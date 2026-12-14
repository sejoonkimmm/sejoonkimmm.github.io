import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  BUTTERFLY_PRESETS,
  ButterflyTuning,
  CAMERA_CONFIG,
  POST_CONFIG,
  SCENE_CONFIG,
} from './config';
import { createButterflySwarm } from './swarm';

interface ButterflyStageProps {
  activePresetIndex: number;
  tuningRef: React.MutableRefObject<ButterflyTuning>;
  className?: string;
}

declare global {
  interface Window {
    __SCENE_READY__?: boolean;
  }
}

export default function ButterflyStage({
  activePresetIndex,
  tuningRef,
  className,
}: ButterflyStageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const presetIndexRef = useRef<number>(activePresetIndex);
  const triggerFadeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const prev = presetIndexRef.current;
    presetIndexRef.current = activePresetIndex;
    if (prev !== activePresetIndex && triggerFadeRef.current) {
      triggerFadeRef.current();
    }
  }, [activePresetIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const isDesktop = () => window.innerWidth > 960;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, SCENE_CONFIG.maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = SCENE_CONFIG.exposure;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SCENE_CONFIG.backgroundHex);
    scene.fog = new THREE.FogExp2(SCENE_CONFIG.fogHex, SCENE_CONFIG.fogDensity);

    const moonKey = new THREE.DirectionalLight(0xcfe8ff, 1.8);
    moonKey.position.set(4.5, 6.0, 5.0);
    scene.add(moonKey);

    const rimLight = new THREE.DirectionalLight(0xb8a4f2, 1.3);
    rimLight.position.set(-5.0, 2.5, -4.5);
    scene.add(rimLight);

    const hemi = new THREE.HemisphereLight(0x94b8e0, 0x06070a, 0.5);
    scene.add(hemi);

    const camera = new THREE.PerspectiveCamera(
      CAMERA_CONFIG.fov,
      window.innerWidth / window.innerHeight,
      CAMERA_CONFIG.near,
      CAMERA_CONFIG.far,
    );
    const initPos = isDesktop() ? CAMERA_CONFIG.desktopPos : CAMERA_CONFIG.mobilePos;
    const initTarget = isDesktop() ? CAMERA_CONFIG.desktopTarget : CAMERA_CONFIG.mobileTarget;
    camera.position.set(...initPos);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = CAMERA_CONFIG.dampingFactor;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = CAMERA_CONFIG.minDistance;
    controls.maxDistance = CAMERA_CONFIG.maxDistance;
    controls.minPolarAngle = CAMERA_CONFIG.minPolarAngle;
    controls.maxPolarAngle = CAMERA_CONFIG.maxPolarAngle;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.14;
    controls.target.set(...initTarget);
    controls.update();

    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      POST_CONFIG.bloomStrength,
      POST_CONFIG.bloomRadius,
      POST_CONFIG.bloomThreshold,
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    const swarm = createButterflySwarm(scene, dpr);
    triggerFadeRef.current = swarm.triggerMoodTransition;

    // Pre-warm trajectories so landing frame 1 has organic stardust trails & poised silhouettes
    for (let k = 0; k < 50; k++) {
      swarm.update(0.04, BUTTERFLY_PRESETS[presetIndexRef.current], tuningRef.current, null);
    }

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(0, 0);
    const cursorPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const pointerWorld = new THREE.Vector3(1.2, 0.2, 0);
    let hasPointer = false;

    const handlePointerMove = (e: PointerEvent) => {
      ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(cursorPlane, pointerWorld);
      hasPointer = true;
    };

    const handleScroll = () => {
      const ratio = THREE.MathUtils.clamp(window.scrollY / (window.innerHeight * 0.85), 0, 1);
      wrap.style.opacity = String(1 - ratio * 0.85);
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, SCENE_CONFIG.maxDpr);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      composer.setPixelRatio(nextDpr);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);

      const tgt = isDesktop() ? CAMERA_CONFIG.desktopTarget : CAMERA_CONFIG.mobileTarget;
      controls.target.set(...tgt);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    window.__SCENE_READY__ = true;

    const animate = () => {
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      const tuning = tuningRef.current;
      const preset = BUTTERFLY_PRESETS[presetIndexRef.current] ?? BUTTERFLY_PRESETS[0];

      const ease = 1 - Math.exp(-dt * 4.0);
      bloomPass.strength += (tuning.bloomStrength - bloomPass.strength) * ease;
      controls.autoRotate = tuning.autoOrbit;
      controls.autoRotateSpeed = 0.14 * Math.max(0.3, tuning.flightSpeed);
      controls.update();

      swarm.update(dt, preset, tuning, hasPointer ? pointerWorld : null);
      composer.render();
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      triggerFadeRef.current = null;
      timer.dispose();
      swarm.dispose();
      controls.dispose();
      composer.dispose();
      renderer.dispose();
    };
  }, [tuningRef]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }} />
    </div>
  );
}
