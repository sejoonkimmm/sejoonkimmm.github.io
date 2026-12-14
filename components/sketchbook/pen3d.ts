import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { SVG_H, SVG_W } from './diagrams';

const FOV_DEG = 26;
const CAM_Y = 14.0;
const VIS_H = 2 * CAM_Y * Math.tan(THREE.MathUtils.degToRad(FOV_DEG / 2));
const VIS_W = VIS_H * (SVG_W / SVG_H);

const HOLD_ROT_X = -0.34;
const HOLD_ROT_Z = -0.62;

export interface PenPose {
  x: number;
  y: number;
  lift: number;
  vx: number;
  vy: number;
  parked: boolean;
  highlighter: boolean;
  accent: string;
  hlColor: string;
}

/**
 * Transparent Three.js PBR 3D Drafting Pen + Chisel Highlighter overlay,
 * mathematically pixel-locked onto the crisp native SVG viewBox (1000x485).
 */
export class Pen3DOverlay {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pmrem: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget;

  private penPivot: THREE.Group;
  private penTiltGroup: THREE.Group;
  private fineliner3D: THREE.Group;
  private highlighter3D: THREE.Group;
  private matAccent: THREE.MeshStandardMaterial;
  private matHlTint: THREE.MeshStandardMaterial;

  private tiltVelX = 0;
  private tiltVelZ = 0;
  private disposables: Array<{ dispose: () => void }> = [];

  constructor(private host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRT = this.pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.85;

    this.camera = new THREE.PerspectiveCamera(FOV_DEG, SVG_W / SVG_H, 0.5, 40);
    this.camera.position.set(0, CAM_Y, 0);
    this.camera.up.set(0, 0, -1);
    this.camera.lookAt(0, 0, 0);

    // Studio softbox lighting + soft paper shadow
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xc8d2e6, 0.95));

    const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.0);
    keyLight.position.set(5.2, 12.0, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.camera.left = -VIS_W * 0.65;
    keyLight.shadow.camera.right = VIS_W * 0.65;
    keyLight.shadow.camera.top = VIS_H * 0.75;
    keyLight.shadow.camera.bottom = -VIS_H * 0.75;
    keyLight.shadow.bias = -0.0003;
    keyLight.shadow.radius = 4.2;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4ecff, 0.75);
    rimLight.position.set(-6, 8, -4);
    this.scene.add(rimLight);

    // Transparent shadow-only catcher at exact y=0 (paper surface)
    const shadowGeo = this.track(new THREE.PlaneGeometry(VIS_W * 1.4, VIS_H * 1.4));
    const shadowMat = this.track(new THREE.ShadowMaterial({ opacity: 0.22, color: 0x161b28 }));
    const shadowCatcher = new THREE.Mesh(shadowGeo, shadowMat);
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.receiveShadow = true;
    this.scene.add(shadowCatcher);

    this.penPivot = new THREE.Group();
    this.scene.add(this.penPivot);
    this.penTiltGroup = new THREE.Group();
    this.penPivot.add(this.penTiltGroup);

    const matBarrel = this.track(new THREE.MeshStandardMaterial({ color: 0x1a1e29, roughness: 0.36, metalness: 0.32 }));
    const matSteel = this.track(new THREE.MeshStandardMaterial({ color: 0xe6ebf3, roughness: 0.16, metalness: 0.94 }));
    const matKnurl = this.track(new THREE.MeshStandardMaterial({ color: 0x2a3142, roughness: 0.48, metalness: 0.76 }));
    this.matAccent = this.track(new THREE.MeshStandardMaterial({ color: 0x6b4de6, roughness: 0.24, metalness: 0.22 }));
    const matNib = this.track(new THREE.MeshStandardMaterial({ color: 0x10131a, roughness: 0.2, metalness: 0.88 }));

    // 3D Rotring-inspired Technical Fineliner (nib tip sits at exact local (0,0,0))
    this.fineliner3D = new THREE.Group();
    this.penTiltGroup.add(this.fineliner3D);

    const nib = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.015, 0.009, 0.17, 16)), matNib);
    nib.position.y = 0.085;
    nib.castShadow = true;
    this.fineliner3D.add(nib);

    const conePts = [
      new THREE.Vector2(0.016, 0.16),
      new THREE.Vector2(0.028, 0.22),
      new THREE.Vector2(0.095, 0.56),
      new THREE.Vector2(0.105, 0.58),
    ];
    const cone = new THREE.Mesh(this.track(new THREE.LatheGeometry(conePts, 28)), matSteel);
    cone.castShadow = true;
    this.fineliner3D.add(cone);

    const grip = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.106, 0.104, 0.66, 28)), matKnurl);
    grip.position.y = 0.91;
    grip.castShadow = true;
    this.fineliner3D.add(grip);

    const ringGeo = this.track(new THREE.TorusGeometry(0.108, 0.0045, 8, 28));
    for (let i = 0; i < 7; i++) {
      const ring = new THREE.Mesh(ringGeo, matSteel);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.64 + i * 0.09;
      this.fineliner3D.add(ring);
    }

    const accentRing = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.108, 0.108, 0.14, 28)), this.matAccent);
    accentRing.position.y = 1.31;
    accentRing.castShadow = true;
    this.fineliner3D.add(accentRing);

    const barrel = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.105, 0.105, 2.2, 6)), matBarrel);
    barrel.position.y = 2.48;
    barrel.castShadow = true;
    this.fineliner3D.add(barrel);

    const clip = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.028, 0.85, 0.022)), matSteel);
    clip.position.set(0.128, 2.86, 0);
    clip.castShadow = true;
    this.fineliner3D.add(clip);

    const clipTop = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.06, 0.03, 0.026)), matSteel);
    clipTop.position.set(0.108, 3.28, 0);
    this.fineliner3D.add(clipTop);

    const capCollar = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.086, 0.102, 0.14, 24)), matSteel);
    capCollar.position.y = 3.65;
    this.fineliner3D.add(capCollar);

    const clickBtn = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.064, 0.066, 0.18, 24)), matSteel);
    clickBtn.position.y = 3.8;
    clickBtn.castShadow = true;
    this.fineliner3D.add(clickBtn);

    // 3D Chisel Highlighter Marker
    this.highlighter3D = new THREE.Group();
    this.highlighter3D.visible = false;
    this.penTiltGroup.add(this.highlighter3D);

    this.matHlTint = this.track(new THREE.MeshStandardMaterial({ color: 0xb9a4ff, roughness: 0.34, metalness: 0.06 }));
    const matHlBody = this.track(
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.22, clearcoat: 0.75, clearcoatRoughness: 0.18 }),
    );

    const hlNib = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.14, 0.18, 0.055)), this.matHlTint);
    hlNib.position.y = 0.09;
    hlNib.castShadow = true;
    this.highlighter3D.add(hlNib);

    const hlCollar = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.14, 0.095, 0.36, 18)), matHlBody);
    hlCollar.position.y = 0.36;
    hlCollar.castShadow = true;
    this.highlighter3D.add(hlCollar);

    const hlMain = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.28, 2.15, 0.17)), matHlBody);
    hlMain.position.y = 1.62;
    hlMain.castShadow = true;
    this.highlighter3D.add(hlMain);

    const hlStripe = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.29, 1.1, 0.11)), this.matHlTint);
    hlStripe.position.y = 1.68;
    this.highlighter3D.add(hlStripe);

    const hlEnd = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.27, 0.25, 0.16)), this.matHlTint);
    hlEnd.position.y = 2.82;
    hlEnd.castShadow = true;
    this.highlighter3D.add(hlEnd);

    this.penTiltGroup.rotation.set(HOLD_ROT_X, 0.2, HOLD_ROT_Z);
  }

  private track<T extends { dispose: () => void }>(obj: T): T {
    this.disposables.push(obj);
    return obj;
  }

  private svg2world(px: number, py: number, y = 0): THREE.Vector3 {
    return new THREE.Vector3((px / SVG_W - 0.5) * VIS_W, y, (py / SVG_H - 0.5) * VIS_H);
  }

  resize(width: number, height: number) {
    if (width <= 0 || height <= 0) return;
    this.renderer.setSize(width, height);
  }

  updateAndRender(pose: PenPose, dt: number) {
    if (pose.parked) {
      this.fineliner3D.visible = true;
      this.highlighter3D.visible = false;
      this.matAccent.color.set('#6b4de6');
      const parkPos = this.svg2world(72, 316, 0.11);
      const k = 1 - Math.exp(-dt * 6.0);
      this.penPivot.position.lerp(parkPos, k);
      this.penTiltGroup.rotation.x += (Math.PI * 0.5 - this.penTiltGroup.rotation.x) * k;
      this.penTiltGroup.rotation.y += (0.0 - this.penTiltGroup.rotation.y) * k;
      this.penTiltGroup.rotation.z += (-0.52 - this.penTiltGroup.rotation.z) * k;
    } else {
      this.fineliner3D.visible = !pose.highlighter;
      this.highlighter3D.visible = pose.highlighter;
      if (pose.highlighter) {
        this.matHlTint.color.set(pose.hlColor);
      } else {
        this.matAccent.color.set(pose.accent);
      }

      this.tiltVelX += (Math.max(-0.2, Math.min(0.2, pose.vy * 0.014)) - this.tiltVelX) * 0.18;
      this.tiltVelZ += (Math.max(-0.2, Math.min(0.2, -pose.vx * 0.014)) - this.tiltVelZ) * 0.18;

      this.penPivot.position.copy(this.svg2world(pose.x, pose.y, pose.lift));
      this.penTiltGroup.rotation.set(HOLD_ROT_X + this.tiltVelX, 0.2, HOLD_ROT_Z + this.tiltVelZ);
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    for (const d of this.disposables) d.dispose();
    this.envRT.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.host) {
      this.host.removeChild(this.renderer.domElement);
    }
  }
}
