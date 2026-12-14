export interface ButterflyTuning {
  flightSpeed: number;
  glowIntensity: number;
  bloomStrength: number;
  cursorAttract: number;
  autoCycle: boolean;
  autoOrbit: boolean;
}

export interface ButterflyPreset {
  id: string;
  label: string;
  sublabel: string;
  title: string;
  desc: string;
  proof: string;
  accentCss: string;
  isAmber: boolean;
  primaryDeep: number;
  primaryGlow: number;
  primaryRim: number;
  secondaryDeep: number;
  secondaryGlow: number;
  secondaryRim: number;
  rareDeep: number;
  rareGlow: number;
  rareRim: number;
  trailHex: number;
  mistHex: number;
  vortexTightness: number;
  verticalSpread: number;
}

export const SCENE_CONFIG = {
  backgroundHex: 0x06070a,
  fogHex: 0x06070a,
  fogDensity: 0.034,
  maxDpr: 2,
  exposure: 1.0,
} as const;

export const CAMERA_CONFIG = {
  fov: 38,
  near: 0.1,
  far: 80,
  desktopPos: [0.0, 0.42, 9.25] as readonly [number, number, number],
  desktopTarget: [-1.05, 0.02, 0.0] as readonly [number, number, number],
  mobilePos: [0.0, 0.35, 10.4] as readonly [number, number, number],
  mobileTarget: [0.0, 0.0, 0.0] as readonly [number, number, number],
  dampingFactor: 0.055,
  minDistance: 5.0,
  maxDistance: 14.5,
  minPolarAngle: Math.PI * 0.24,
  maxPolarAngle: Math.PI * 0.68,
};

export const POST_CONFIG = {
  bloomStrength: 0.30,
  bloomRadius: 0.56,
  bloomThreshold: 0.90,
} as const;

export const SWARM_CONFIG = {
  count: 28,
  heroCount: 6,
  trailParticles: 1050,
  ambientMotes: 260,
  swirlCenterDesktop: [1.15, 0.08, -0.45] as readonly [number, number, number],
  swirlCenterMobile: [0.0, 0.08, 0.0] as readonly [number, number, number],
  wingSpanBase: 0.68,
  wingLengthBase: 0.62,
};

export const DEFAULT_TUNING: ButterflyTuning = {
  flightSpeed: 0.95,
  glowIntensity: 1.04,
  bloomStrength: 0.30,
  cursorAttract: 0.85,
  autoCycle: true,
  autoOrbit: true,
};

export const AUTO_CYCLE_SECONDS = 10.0;

export const BUTTERFLY_PRESETS: ButterflyPreset[] = [
  {
    id: 'lunar-lavender',
    label: 'Platform & GitOps',
    sublabel: 'Lunar Lavender',
    title: 'Platform engineering built for zero-downtime scale.',
    desc: 'Platform & DevOps Engineer in Düsseldorf powering pan-European toll & mobility infrastructure across 15+ European toll domains and 430k+ B2B fleet customers — eliminating rollout outages and cutting release wait by 89%.',
    proof: 'Pan-European Toll Platform · 430k+ B2B fleets · −89% gate wait · 0s rollout outage',
    accentCss: '#b8a4f2',
    isAmber: false,
    primaryDeep: 0x241d3d,
    primaryGlow: 0xb69ff0,
    primaryRim: 0xeee8ff,
    secondaryDeep: 0x182130,
    secondaryGlow: 0x9cb4cf,
    secondaryRim: 0xe6eef6,
    rareDeep: 0x162b30,
    rareGlow: 0x7cb5b3,
    rareRim: 0xd9f0ef,
    trailHex: 0xc4b5f5,
    mistHex: 0x262a42,
    vortexTightness: 0.96,
    verticalSpread: 2.35,
  },
  {
    id: 'arctic-silver',
    label: 'Zero-Trust & DevSecOps',
    sublabel: 'Arctic Silver',
    title: 'Zero-trust security enforced from IaC to runtime.',
    desc: 'Closing public attack surfaces across AKS and self-managed Kubernetes with Private Endpoints, Key Vault ESO, Pod Security Standards, and CrowdSec WAF.',
    proof: '−100% Critical CVEs · −100% public storage exposure · −98% fintech CVEs',
    accentCss: '#93c5e6',
    isAmber: false,
    primaryDeep: 0x161d26,
    primaryGlow: 0xbec8d6,
    primaryRim: 0xf4f7fb,
    secondaryDeep: 0x122638,
    secondaryGlow: 0x7db8d6,
    secondaryRim: 0xdff2fc,
    rareDeep: 0x132b2d,
    rareGlow: 0x74b3b5,
    rareRim: 0xdcf4f5,
    trailHex: 0xbdd8eb,
    mistHex: 0x1f2b38,
    vortexTightness: 1.04,
    verticalSpread: 2.15,
  },
  {
    id: 'champagne-ivory',
    label: 'AI Security & M.Sc.',
    sublabel: 'Champagne & Ivory',
    title: 'AI security & automated fleet remediation.',
    desc: 'M.Sc. Cybersecurity candidate at Aston University bridging cloud-native platforms with AI security — automating fleet-wide CVE remediation with 80–85% effort compression.',
    proof: 'M.Sc. Cybersecurity (Aston) · −100% Critical CVEs · −85% patching effort · Porsche Winner',
    accentCss: '#dec08f',
    isAmber: true,
    primaryDeep: 0x2e2518,
    primaryGlow: 0xd9ba88,
    primaryRim: 0xfaf0dc,
    secondaryDeep: 0x28241f,
    secondaryGlow: 0xd8d0c3,
    secondaryRim: 0xf7f3ec,
    rareDeep: 0x382317,
    rareGlow: 0xcf9468,
    rareRim: 0xfbe5d3,
    trailHex: 0xe6d2b0,
    mistHex: 0x2e2820,
    vortexTightness: 0.94,
    verticalSpread: 2.45,
  },
];
