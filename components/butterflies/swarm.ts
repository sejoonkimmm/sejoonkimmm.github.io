import * as THREE from 'three';
import {
  BUTTERFLY_PRESETS,
  ButterflyPreset,
  ButterflyTuning,
  SWARM_CONFIG,
} from './config';
import { createBiologicalWingTexture } from './wingTextures';

interface ButterflyAgent {
  isHero: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  angle: number;
  orbitRadius: number;
  baseY: number;
  scale: number;
  speedMult: number;
  bobFreq: number;
  bobAmp: number;
  phase: number;
  flapPhase: number;
  flapFreqBase: number;
  flapAngle: number;
  flapVel: number;
}

export interface ButterflySwarmHandle {
  update: (
    dt: number,
    preset: ButterflyPreset,
    tuning: ButterflyTuning,
    pointerWorldPos: THREE.Vector3 | null,
  ) => void;
  snapToPreset: (preset: ButterflyPreset) => void;
  triggerMoodTransition: () => void;
  dispose: () => void;
}

function createPRNG(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createSubdividedWingsGeometry(span: number, length: number, segX = 18, segZ = 18) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const sides: number[] = [];
  const indices: number[] = [];

  let vOffset = 0;

  for (const side of [1, -1]) {
    for (let iz = 0; iz <= segZ; iz++) {
      const v = iz / segZ;
      const z = (v - 0.5) * length;

      for (let ix = 0; ix <= segX; ix++) {
        const u = ix / segX;
        const x = side * u * span;
        const y = Math.sin(u * Math.PI) * 0.025;

        positions.push(x, y, z);
        uvs.push(u, v);
        sides.push(side);
      }
    }

    const row = segX + 1;
    for (let iz = 0; iz < segZ; iz++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = vOffset + iz * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;

        if (side === 1) {
          indices.push(a, c, b, b, c, d);
        } else {
          indices.push(a, b, c, b, d, c);
        }
      }
    }
    vOffset += (segX + 1) * (segZ + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('aSide', new THREE.Float32BufferAttribute(sides, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createBodyGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  const body = new THREE.CapsuleGeometry(0.022, 0.28, 6, 10);
  body.rotateX(Math.PI * 0.5);
  body.translate(0, -0.008, -0.03);
  parts.push(body);

  const head = new THREE.SphereGeometry(0.028, 8, 8);
  head.translate(0, 0.004, 0.145);
  parts.push(head);

  for (const side of [1, -1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.012, 0.015, 0.155),
      new THREE.Vector3(side * 0.055, 0.068, 0.24),
      new THREE.Vector3(side * 0.105, 0.115, 0.31),
    ]);
    parts.push(new THREE.TubeGeometry(curve, 8, 0.0042, 5, false));
  }

  let totalVerts = 0;
  const nonIndexed = parts.map((g) => {
    const ni = g.index ? g.toNonIndexed() : g;
    totalVerts += ni.attributes.position.count;
    return ni;
  });

  const mergedPos = new Float32Array(totalVerts * 3);
  const mergedNorm = new Float32Array(totalVerts * 3);
  let cursor = 0;

  for (const g of nonIndexed) {
    const p = g.attributes.position.array as Float32Array;
    const n = g.attributes.normal.array as Float32Array;
    mergedPos.set(p, cursor);
    mergedNorm.set(n, cursor);
    cursor += p.length;
    g.dispose();
  }
  parts.forEach((g) => g.dispose());

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3));
  return merged;
}

export function createButterflySwarm(scene: THREE.Scene, dpr = 2): ButterflySwarmHandle {
  const rand = createPRNG(20261214);
  const count = SWARM_CONFIG.count;
  const isDesktop = () => window.innerWidth > 960;

  const wingTex = createBiologicalWingTexture(1024);
  const wingGeo = createSubdividedWingsGeometry(
    SWARM_CONFIG.wingSpanBase,
    SWARM_CONFIG.wingLengthBase,
    18,
    18,
  );

  const flapAngleArr = new Float32Array(count);
  const flapVelArr = new Float32Array(count);
  const speciesArr = new Float32Array(count);
  const shimmerSeedArr = new Float32Array(count);

  const flapAngleAttr = new THREE.InstancedBufferAttribute(flapAngleArr, 1);
  const flapVelAttr = new THREE.InstancedBufferAttribute(flapVelArr, 1);
  const speciesAttr = new THREE.InstancedBufferAttribute(speciesArr, 1);
  const shimmerSeedAttr = new THREE.InstancedBufferAttribute(shimmerSeedArr, 1);
  flapAngleAttr.setUsage(THREE.DynamicDrawUsage);
  flapVelAttr.setUsage(THREE.DynamicDrawUsage);

  wingGeo.setAttribute('aFlapAngle', flapAngleAttr);
  wingGeo.setAttribute('aFlapVel', flapVelAttr);
  wingGeo.setAttribute('aSpecies', speciesAttr);
  wingGeo.setAttribute('aSeed', shimmerSeedAttr);

  const initPreset = BUTTERFLY_PRESETS[0];
  const wingUniforms = {
    uWingTex: { value: wingTex },
    uTime: { value: 0 },
    uGlowIntensity: { value: 1.04 },
    uPrimaryDeep: { value: new THREE.Color(initPreset.primaryDeep) },
    uPrimaryGlow: { value: new THREE.Color(initPreset.primaryGlow) },
    uPrimaryRim: { value: new THREE.Color(initPreset.primaryRim) },
    uSecondaryDeep: { value: new THREE.Color(initPreset.secondaryDeep) },
    uSecondaryGlow: { value: new THREE.Color(initPreset.secondaryGlow) },
    uSecondaryRim: { value: new THREE.Color(initPreset.secondaryRim) },
    uRareDeep: { value: new THREE.Color(initPreset.rareDeep) },
    uRareGlow: { value: new THREE.Color(initPreset.rareGlow) },
    uRareRim: { value: new THREE.Color(initPreset.rareRim) },
  };

  const wingMat = new THREE.ShaderMaterial({
    uniforms: wingUniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    vertexShader: /* glsl */ `
      attribute float aSide;
      attribute float aFlapAngle;
      attribute float aFlapVel;
      attribute float aSpecies;
      attribute float aSeed;

      varying vec2 vUv;
      varying float vSpecies;
      varying float vSeed;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vDist;

      void main() {
        vUv = uv;
        vSpecies = aSpecies;
        vSeed = aSeed;

        vec3 p = position;
        float r = abs(p.x);
        float u = uv.x;

        float tipLag = -aFlapVel * pow(u, 1.55) * 0.28;
        float trailWave = sin(uv.y * 5.0 - aFlapAngle * 1.4) * u * 0.045;
        float theta = aFlapAngle + tipLag + trailWave;

        float c = cos(theta);
        float s = sin(theta);

        vec3 deformed;
        deformed.x = aSide * (c * r);
        deformed.y = s * r + p.y - sin(aFlapAngle) * 0.04;
        deformed.z = p.z;

        vec3 localNorm = normalize(vec3(-aSide * s, c, 0.08 * (0.5 - uv.y)));
        vec4 worldPos = modelMatrix * instanceMatrix * vec4(deformed, 1.0);
        mat3 instNormalMat = mat3(modelMatrix) * mat3(instanceMatrix);
        vWorldNormal = normalize(instNormalMat * localNorm);
        vWorldPos = worldPos.xyz;

        vec4 mvPos = viewMatrix * worldPos;
        vDist = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uWingTex;
      uniform float uTime;
      uniform float uGlowIntensity;
      uniform vec3 uPrimaryDeep;
      uniform vec3 uPrimaryGlow;
      uniform vec3 uPrimaryRim;
      uniform vec3 uSecondaryDeep;
      uniform vec3 uSecondaryGlow;
      uniform vec3 uSecondaryRim;
      uniform vec3 uRareDeep;
      uniform vec3 uRareGlow;
      uniform vec3 uRareRim;

      varying vec2 vUv;
      varying float vSpecies;
      varying float vSeed;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying float vDist;

      void main() {
        vec4 mask = texture2D(uWingTex, vUv);
        float alpha = mask.r;
        if (alpha < 0.35) discard;

        float scaleField = mask.g;
        float veinMask = mask.b;

        vec3 deepCol;
        vec3 glowCol;
        vec3 rimCol;
        if (vSpecies < 0.62) {
          float k = vSpecies / 0.62;
          deepCol = mix(uPrimaryDeep, uSecondaryDeep, k * 0.38);
          glowCol = mix(uPrimaryGlow, uSecondaryGlow, k * 0.38);
          rimCol  = mix(uPrimaryRim,  uSecondaryRim,  k * 0.38);
        } else if (vSpecies < 0.84) {
          deepCol = uSecondaryDeep;
          glowCol = uSecondaryGlow;
          rimCol  = uSecondaryRim;
        } else {
          deepCol = uRareDeep;
          glowCol = uRareGlow;
          rimCol  = uRareRim;
        }

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 N = normalize(vWorldNormal);
        float ndv = abs(dot(N, V));
        float edgeDamp = smoothstep(0.06, 0.26, ndv);
        float fresnel = pow(1.0 - ndv, 2.2) * edgeDamp;

        vec3 L = normalize(vec3(0.45, 0.78, 0.55));
        float lit = 0.88 + 0.12 * abs(dot(N, L));
        float shimmer = 0.94 + 0.06 * sin(vUv.x * 7.0 - uTime * 1.15 + vSeed * 9.0);

        vec3 membrane = mix(deepCol, glowCol, smoothstep(0.08, 0.82, scaleField));
        membrane = mix(membrane, rimCol, fresnel * (0.36 + 0.28 * scaleField));

        vec3 veinColor = deepCol * 0.20;
        vec3 color = mix(membrane, veinColor, veinMask * 0.80);

        float pearlBoost = smoothstep(0.84, 0.99, scaleField) * 0.72;
        float emissiveStrength = (0.74 + scaleField * 0.60 + fresnel * 0.28 + pearlBoost) * shimmer * uGlowIntensity;
        color *= lit * emissiveStrength;

        float fogFactor = smoothstep(18.0, 5.8, vDist);
        color = mix(vec3(0.024, 0.027, 0.039), color, clamp(fogFactor, 0.24, 1.0));

        float finalAlpha = smoothstep(0.35, 0.72, alpha) * mix(0.86, 0.97, veinMask + scaleField * 0.38);
        gl_FragColor = vec4(color, finalAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const wingMesh = new THREE.InstancedMesh(wingGeo, wingMat, count);
  wingMesh.frustumCulled = false;
  scene.add(wingMesh);

  const bodyGeo = createBodyGeometry();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x0e1422,
    roughness: 0.45,
    metalness: 0.35,
    emissive: new THREE.Color(0x16243d),
    emissiveIntensity: 0.45,
  });
  const bodyMesh = new THREE.InstancedMesh(bodyGeo, bodyMat, count);
  bodyMesh.frustumCulled = false;
  scene.add(bodyMesh);

  const agents: ButterflyAgent[] = [];
  const center = isDesktop()
    ? new THREE.Vector3(...SWARM_CONFIG.swirlCenterDesktop)
    : new THREE.Vector3(...SWARM_CONFIG.swirlCenterMobile);

  const heroSpecs = [
    { ang: 0.15, rad: 1.45, y: 1.35, s: 1.06 },
    { ang: 1.15, rad: 2.35, y: 0.55, s: 1.16 },
    { ang: 2.25, rad: 1.95, y: -0.95, s: 1.12 },
    { ang: 3.45, rad: 2.65, y: 1.15, s: 1.02 },
    { ang: 4.55, rad: 1.75, y: -1.35, s: 1.18 },
    { ang: 5.55, rad: 2.85, y: -0.15, s: 1.08 },
  ];

  for (let i = 0; i < count; i++) {
    const isHero = i < SWARM_CONFIG.heroCount;
    let orbitRadius: number;
    let baseY: number;
    let scale: number;
    let angle: number;

    if (isHero) {
      const spec = heroSpecs[i % heroSpecs.length];
      angle = spec.ang;
      orbitRadius = spec.rad;
      baseY = spec.y;
      scale = spec.s;
    } else {
      angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.65;
      orbitRadius = 1.45 + rand() * 3.15;
      baseY = (rand() - 0.5) * 4.7;
      scale = 0.48 + rand() * 0.48;
    }

    const pos = new THREE.Vector3(
      center.x + Math.cos(angle) * orbitRadius * 1.12,
      center.y + baseY,
      center.z + Math.sin(angle) * orbitRadius * 0.88,
    );

    const tangent = new THREE.Vector3(-Math.sin(angle), 0.12, Math.cos(angle)).normalize();

    agents.push({
      isHero,
      pos,
      vel: tangent.multiplyScalar(0.55 + rand() * 0.3),
      angle,
      orbitRadius,
      baseY,
      scale,
      speedMult: isHero ? 0.6 + rand() * 0.22 : 0.65 + rand() * 0.45,
      bobFreq: 0.34 + rand() * 0.34,
      bobAmp: isHero ? 0.3 + rand() * 0.2 : 0.35 + rand() * 0.4,
      phase: rand() * Math.PI * 2,
      flapPhase: rand() * Math.PI * 2,
      flapFreqBase: 3.0 + rand() * 1.3,
      flapAngle: 0.22 + rand() * 0.4,
      flapVel: 0,
    });

    speciesArr[i] = isHero ? (i === 2 ? 0.88 : (i % 2 === 0 ? 0.15 : 0.68)) : rand();
    shimmerSeedArr[i] = rand();
  }
  speciesAttr.needsUpdate = true;
  shimmerSeedAttr.needsUpdate = true;

  // Bioluminescent wingtip stardust trails
  const trailN = SWARM_CONFIG.trailParticles;
  const trailPos = new Float32Array(trailN * 3);
  const trailVel = new Float32Array(trailN * 3);
  const trailLife = new Float32Array(trailN);
  const trailSize = new Float32Array(trailN);

  for (let i = 0; i < trailN; i++) {
    trailPos[i * 3 + 1] = -999;
    trailLife[i] = 0;
    trailSize[i] = 0.6 + rand() * 1.1;
  }

  const trailGeo = new THREE.BufferGeometry();
  const trailPosAttr = new THREE.BufferAttribute(trailPos, 3);
  const trailLifeAttr = new THREE.BufferAttribute(trailLife, 1);
  trailPosAttr.setUsage(THREE.DynamicDrawUsage);
  trailLifeAttr.setUsage(THREE.DynamicDrawUsage);

  trailGeo.setAttribute('position', trailPosAttr);
  trailGeo.setAttribute('aLife', trailLifeAttr);
  trailGeo.setAttribute('aSize', new THREE.BufferAttribute(trailSize, 1));

  const trailUniforms = {
    uColor: { value: new THREE.Color(initPreset.trailHex) },
    uDpr: { value: dpr },
  };

  const trailMat = new THREE.ShaderMaterial({
    uniforms: trailUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uDpr;
      attribute float aLife;
      attribute float aSize;
      varying float vLife;
      void main() {
        vLife = aLife;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp((16.0 * aSize * aLife) * uDpr / max(1.4, -mv.z), 0.0, 6.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vLife;
      void main() {
        if (vLife <= 0.01) discard;
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.04, d);
        gl_FragColor = vec4(uColor * 1.38, soft * soft * vLife * 0.58);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const trailPoints = new THREE.Points(trailGeo, trailMat);
  trailPoints.frustumCulled = false;
  scene.add(trailPoints);

  let trailCursor = 0;
  function spawnTrailParticle(x: number, y: number, z: number, vx: number, vy: number, vz: number) {
    const i = trailCursor;
    trailCursor = (trailCursor + 1) % trailN;
    trailPos[i * 3] = x;
    trailPos[i * 3 + 1] = y;
    trailPos[i * 3 + 2] = z;
    trailVel[i * 3] = vx;
    trailVel[i * 3 + 1] = vy;
    trailVel[i * 3 + 2] = vz;
    trailLife[i] = 0.92;
  }

  // Ambient floating sanctuary dust
  const ambN = SWARM_CONFIG.ambientMotes;
  const ambPos = new Float32Array(ambN * 3);
  const ambSeed = new Float32Array(ambN * 2);
  for (let i = 0; i < ambN; i++) {
    ambPos[i * 3] = (rand() - 0.5) * 14.0 + 0.5;
    ambPos[i * 3 + 1] = (rand() - 0.5) * 8.5;
    ambPos[i * 3 + 2] = (rand() - 0.5) * 11.0;
    ambSeed[i * 2] = rand() * Math.PI * 2;
    ambSeed[i * 2 + 1] = 0.5 + rand() * 0.9;
  }
  const ambGeo = new THREE.BufferGeometry();
  ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
  ambGeo.setAttribute('aSeed', new THREE.BufferAttribute(ambSeed, 2));

  const ambUniforms = {
    uTime: { value: 0 },
    uDpr: { value: dpr },
    uColor: { value: new THREE.Color(initPreset.trailHex) },
  };
  const ambMat = new THREE.ShaderMaterial({
    uniforms: ambUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uDpr;
      attribute vec2 aSeed;
      varying float vA;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.25 + aSeed.x) * 0.28;
        p.x += cos(uTime * 0.19 + aSeed.x * 1.4) * 0.22;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((5.5 * aSeed.y) * uDpr / max(1.5, -mv.z), 1.0, 3.0);
        vA = (0.12 + 0.14 * sin(uTime * 0.9 + aSeed.x)) * smoothstep(15.0, 3.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(uColor, smoothstep(0.5, 0.08, d) * vA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const ambPoints = new THREE.Points(ambGeo, ambMat);
  scene.add(ambPoints);

  // Whisper-subtle neutral depth mist behind the sanctuary
  const mistGeo = new THREE.PlaneGeometry(11.5, 11.5);
  const mistUniforms = {
    uColor: { value: new THREE.Color(initPreset.mistHex) },
    uTime: { value: 0 },
  };
  const mistMat = new THREE.ShaderMaterial({
    uniforms: mistUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p);
        float glow = exp(-r * r * 10.5) * (0.048 + 0.008 * sin(uTime * 0.6));
        gl_FragColor = vec4(uColor, glow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const mistMesh = new THREE.Mesh(mistGeo, mistMat);
  mistMesh.position.set(isDesktop() ? 1.7 : 0.0, 0.15, -5.8);
  scene.add(mistMesh);

  // Reusable simulation scratch vectors (zero per-frame GC churn)
  const dummy = new THREE.Object3D();
  const targetPos = new THREE.Vector3();
  const toTarget = new THREE.Vector3();
  const forwardAxis = new THREE.Vector3(0, 0, 1);
  const upAxis = new THREE.Vector3(0, 1, 0);
  const velDir = new THREE.Vector3();
  const rightVec = new THREE.Vector3();
  const lookMat = new THREE.Matrix4();
  const targetQuat = new THREE.Quaternion();
  const bankQuat = new THREE.Quaternion();
  const cursorWorld = new THREE.Vector3();
  const tmpCol = new THREE.Color();

  let simTime = 0;
  let emitAccum = 0;
  let moodFade = 1.0;

  function lerpUniformColor(uniform: { value: THREE.Color }, hex: number, ease: number) {
    tmpCol.setHex(hex);
    uniform.value.lerp(tmpCol, ease);
  }

  function triggerMoodTransition() {
    moodFade = 0.0;
  }

  function update(
    dt: number,
    preset: ButterflyPreset,
    tuning: ButterflyTuning,
    pointerWorldPos: THREE.Vector3 | null,
  ) {
    const speed = tuning.flightSpeed;
    simTime += dt * speed;
    const colorEase = 1 - Math.exp(-dt * 1.9);

    if (moodFade < 1.0) {
      moodFade = Math.min(1.0, moodFade + dt / 1.35);
    }
    const breathDip = 1.0 - Math.sin(moodFade * Math.PI) * 0.34;
    const targetGlow = tuning.glowIntensity * breathDip;

    wingUniforms.uTime.value = simTime;
    wingUniforms.uGlowIntensity.value += (targetGlow - wingUniforms.uGlowIntensity.value) * (1 - Math.exp(-dt * 5.0));
    ambUniforms.uTime.value = simTime;
    mistUniforms.uTime.value = simTime;

    lerpUniformColor(wingUniforms.uPrimaryDeep, preset.primaryDeep, colorEase);
    lerpUniformColor(wingUniforms.uPrimaryGlow, preset.primaryGlow, colorEase);
    lerpUniformColor(wingUniforms.uPrimaryRim, preset.primaryRim, colorEase);
    lerpUniformColor(wingUniforms.uSecondaryDeep, preset.secondaryDeep, colorEase);
    lerpUniformColor(wingUniforms.uSecondaryGlow, preset.secondaryGlow, colorEase);
    lerpUniformColor(wingUniforms.uSecondaryRim, preset.secondaryRim, colorEase);
    lerpUniformColor(wingUniforms.uRareDeep, preset.rareDeep, colorEase);
    lerpUniformColor(wingUniforms.uRareGlow, preset.rareGlow, colorEase);
    lerpUniformColor(wingUniforms.uRareRim, preset.rareRim, colorEase);
    lerpUniformColor(trailUniforms.uColor, preset.trailHex, colorEase);
    lerpUniformColor(ambUniforms.uColor, preset.trailHex, colorEase);
    lerpUniformColor(mistUniforms.uColor, preset.mistHex, colorEase);

    const cx = isDesktop() ? SWARM_CONFIG.swirlCenterDesktop[0] : SWARM_CONFIG.swirlCenterMobile[0];
    const cy = isDesktop() ? SWARM_CONFIG.swirlCenterDesktop[1] : SWARM_CONFIG.swirlCenterMobile[1];

    if (pointerWorldPos) cursorWorld.copy(pointerWorldPos);

    emitAccum += dt * 44 * Math.max(0.3, speed);
    const shouldEmit = emitAccum >= 1;
    if (shouldEmit) emitAccum -= Math.floor(emitAccum);

    for (let i = 0; i < count; i++) {
      const a = agents[i];

      const ang = a.angle + simTime * 0.13 * a.speedMult;
      const rad = (a.orbitRadius / preset.vortexTightness) + Math.sin(simTime * 0.36 + a.phase) * 0.35;
      const yWave = Math.sin(simTime * a.bobFreq + a.phase) * a.bobAmp;
      const zTilt = Math.cos(simTime * 0.24 + a.phase) * 0.55;

      targetPos.set(
        cx + Math.cos(ang) * rad * 1.12,
        cy + (a.baseY * (preset.verticalSpread / 2.35)) + yWave,
        Math.sin(ang) * rad * 0.85 + zTilt,
      );

      if (pointerWorldPos && tuning.cursorAttract > 0.02) {
        const distToCursor = a.pos.distanceTo(cursorWorld);
        if (distToCursor < 3.4 && distToCursor > 0.88) {
          const pull = (1.0 - distToCursor / 3.4) * 0.42 * tuning.cursorAttract;
          targetPos.lerp(cursorWorld, pull * 0.38);
        }
      }

      toTarget.subVectors(targetPos, a.pos);
      const steer = a.isHero ? 1.15 : 1.35;
      a.vel.addScaledVector(toTarget, dt * steer * Math.max(0.3, speed));
      a.vel.multiplyScalar(Math.exp(-dt * 1.55));

      const minSpd = a.isHero ? 0.36 : 0.42;
      const maxSpd = a.isHero ? 0.96 : 1.2;
      const spd = a.vel.length();
      if (spd < minSpd) a.vel.setLength(minSpd);
      else if (spd > maxSpd) a.vel.setLength(maxSpd);

      a.pos.addScaledVector(a.vel, dt * Math.max(0.25, speed));

      const climbBoost = THREE.MathUtils.clamp(a.vel.y * 0.6 + 0.48, 0.28, 1.18);
      const glideGate = 0.54 + 0.46 * Math.sin(simTime * 0.62 + a.phase * 1.7);
      const effectiveFreq = a.flapFreqBase * (0.48 + 0.52 * climbBoost * glideGate) * Math.max(0.35, speed);

      const prevAngle = a.flapAngle;
      a.flapPhase += dt * effectiveFreq;
      const rawWave = Math.sin(a.flapPhase);
      const targetFlap = rawWave > 0 ? rawWave * 1.02 : rawWave * 0.58;
      a.flapAngle += (targetFlap - a.flapAngle) * Math.min(1, dt * 12);
      a.flapVel = THREE.MathUtils.clamp((a.flapAngle - prevAngle) / Math.max(dt, 0.004), -8, 8) * 0.13;

      flapAngleArr[i] = a.flapAngle;
      flapVelArr[i] = a.flapVel;

      velDir.copy(a.vel).normalize();
      rightVec.crossVectors(upAxis, velDir);
      if (rightVec.lengthSq() < 0.0001) rightVec.set(1, 0, 0);
      else rightVec.normalize();

      lookMat.lookAt(targetPos.copy(a.pos).add(velDir), a.pos, upAxis);
      targetQuat.setFromRotationMatrix(lookMat);
      const pitchOffset = 0.22 + a.vel.y * 0.14;
      bankQuat.setFromAxisAngle(forwardAxis, Math.sin(a.angle + simTime * 0.4) * 0.25);

      dummy.position.copy(a.pos);
      dummy.quaternion.copy(targetQuat).multiply(bankQuat);
      dummy.rotateX(-pitchOffset);
      dummy.scale.setScalar(a.scale);
      dummy.updateMatrix();

      wingMesh.setMatrixAt(i, dummy.matrix);
      bodyMesh.setMatrixAt(i, dummy.matrix);

      if (shouldEmit && (a.isHero || i % 2 === Math.floor(simTime * 9) % 2)) {
        const wingOffset = a.scale * SWARM_CONFIG.wingSpanBase * 0.72;
        const sideSign = i % 2 === 0 ? 1 : -1;
        spawnTrailParticle(
          a.pos.x + rightVec.x * wingOffset * sideSign,
          a.pos.y + Math.sin(a.flapAngle) * wingOffset * 0.65,
          a.pos.z + rightVec.z * wingOffset * sideSign,
          (Math.random() - 0.5) * 0.14,
          -0.04 - Math.random() * 0.06,
          (Math.random() - 0.5) * 0.14,
        );
      }
    }

    wingMesh.instanceMatrix.needsUpdate = true;
    bodyMesh.instanceMatrix.needsUpdate = true;
    flapAngleAttr.needsUpdate = true;
    flapVelAttr.needsUpdate = true;

    for (let i = 0; i < trailN; i++) {
      if (trailLife[i] > 0) {
        trailPos[i * 3] += trailVel[i * 3] * dt;
        trailPos[i * 3 + 1] += trailVel[i * 3 + 1] * dt;
        trailPos[i * 3 + 2] += trailVel[i * 3 + 2] * dt;
        trailLife[i] = Math.max(0, trailLife[i] - dt * 0.30);
      }
    }
    trailPosAttr.needsUpdate = true;
    trailLifeAttr.needsUpdate = true;
  }

  function snapToPreset(preset: ButterflyPreset) {
    wingUniforms.uPrimaryDeep.value.setHex(preset.primaryDeep);
    wingUniforms.uPrimaryGlow.value.setHex(preset.primaryGlow);
    wingUniforms.uPrimaryRim.value.setHex(preset.primaryRim);
    wingUniforms.uSecondaryDeep.value.setHex(preset.secondaryDeep);
    wingUniforms.uSecondaryGlow.value.setHex(preset.secondaryGlow);
    wingUniforms.uSecondaryRim.value.setHex(preset.secondaryRim);
    wingUniforms.uRareDeep.value.setHex(preset.rareDeep);
    wingUniforms.uRareGlow.value.setHex(preset.rareGlow);
    wingUniforms.uRareRim.value.setHex(preset.rareRim);
    trailUniforms.uColor.value.setHex(preset.trailHex);
    ambUniforms.uColor.value.setHex(preset.trailHex);
    mistUniforms.uColor.value.setHex(preset.mistHex);
  }

  function dispose() {
    wingGeo.dispose();
    wingMat.dispose();
    wingTex.dispose();
    bodyGeo.dispose();
    bodyMat.dispose();
    trailGeo.dispose();
    trailMat.dispose();
    ambGeo.dispose();
    ambMat.dispose();
    mistGeo.dispose();
    mistMat.dispose();
  }

  return {
    update,
    snapToPreset,
    triggerMoodTransition,
    dispose,
  };
}
