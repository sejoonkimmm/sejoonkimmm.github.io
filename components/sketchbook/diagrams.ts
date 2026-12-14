export type DiagramKey =
  | 'dkv'
  | 'travel'
  | 'fintech'
  | 'azure'
  | 'seame'
  | 'transcendence';

export interface FillStep {
  type: 'fill';
  d: string;
  fill: string;
  shadow?: boolean;
}

export interface PathStep {
  type: 'path';
  d: string;
  stroke: string;
  strokeWidth?: number;
  dashed?: string;
  opacity?: number;
  speedMult?: number;
  accent?: string;
  highlighter?: boolean;
  hlColor?: string;
  layer?: 'under' | 'ink';
}

export interface TextStep {
  type: 'text';
  x: number;
  y: number;
  text: string;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
}

export type DrawStep = FillStep | PathStep | TextStep;

export interface SketchDiagramSpec {
  key: DiagramKey;
  tabLabel: string;
  swatch: string;
  title: string;
  badge: string;
  detailHref: string;
  steps: DrawStep[];
}

export const SVG_W = 1000;
export const SVG_H = 485;

export const INK = {
  black: '#141824',
  muted: '#576175',
  cobalt: '#2550cc',
  lavender: '#6b4de6',
  mint: '#0c825d',
  amber: '#b36b00',
  red: '#cf3636',
  groupBg: 'rgba(246, 248, 253, 0.72)',
  hlLav: 'rgba(186, 164, 255, 0.44)',
  hlMint: 'rgba(110, 231, 183, 0.44)',
  hlAmb: 'rgba(253, 211, 106, 0.50)',
} as const;

function prng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 4294967296) * 2 - 1;
  };
}

function makeGroupSteps(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  { stroke = INK.lavender, labelColor = INK.lavender, seed = 100 }: { stroke?: string; labelColor?: string; seed?: number } = {},
): DrawStep[] {
  const r = prng(seed);
  const j = (n = 1.8) => +(r() * n).toFixed(1);
  const x2 = x + w;
  const y2 = y + h;
  const mx = (x + x2) / 2;
  const my = (y + y2) / 2;
  const d = `M ${x + j()} ${y + j()} Q ${mx + j(2.4)} ${y + j(2)} ${x2 + j()} ${y + j()} Q ${x2 + j(2)} ${my + j(2.4)} ${x2 + j()} ${y2 + j()} Q ${mx + j(2.4)} ${y2 + j(2)} ${x + j()} ${y2 + j()} Q ${x + j(2)} ${my + j(2.4)} ${x + j()} ${y + j()} Z`;
  return [
    { type: 'fill', d, fill: INK.groupBg },
    { type: 'path', d, stroke, strokeWidth: 1.55, dashed: '8 6', speedMult: 1.7, accent: stroke },
    { type: 'text', x: x + 16, y: y + 24, text: label, size: 13.5, weight: 700, fill: labelColor, anchor: 'start' },
  ];
}

interface BoxOpts {
  stroke?: string;
  fill?: string;
  dashed?: boolean;
  seed?: number;
  title?: string;
  sub?: string;
  sub2?: string;
  titleColor?: string;
  subColor?: string;
  sub2Color?: string;
}

function makeBoxSteps(
  x: number,
  y: number,
  w: number,
  h: number,
  {
    stroke = INK.black,
    fill = '#ffffff',
    dashed = false,
    seed = 1,
    title = '',
    sub = '',
    sub2 = '',
    titleColor = INK.black,
    subColor = INK.muted,
    sub2Color = INK.muted,
  }: BoxOpts = {},
): DrawStep[] {
  const r = prng(seed);
  const j = (n = 1.8) => +(r() * n).toFixed(1);
  const x2 = x + w;
  const y2 = y + h;
  const mx = (x + x2) / 2;
  const my = (y + y2) / 2;
  const p1 = `M ${x + j(1.4)} ${y + j(1.4)} Q ${mx + j(2.6)} ${y + j(2.2)} ${x2 + j(1.4)} ${y + j(1.4)} Q ${x2 + j(2.2)} ${my + j(2.6)} ${x2 + j(1.4)} ${y2 + j(1.4)} Q ${mx + j(2.6)} ${y2 + j(2.2)} ${x + j(1.4)} ${y2 + j(1.4)} Q ${x + j(2.2)} ${my + j(2.6)} ${x + j(1.4)} ${y + j(1.4)} Z`;
  const pDouble = `M ${x + 3} ${y + 3} Q ${mx + j(2)} ${y + 2 + j(1.4)} ${x2 - 3} ${y + 3.1}`;

  const lines = [title, sub, sub2].filter(Boolean);
  const baseY = lines.length === 1 ? my + 5 : lines.length === 2 ? y + h * 0.42 : y + h * 0.32;

  const steps: DrawStep[] = [
    { type: 'fill', d: p1, fill, shadow: !dashed },
    { type: 'path', d: p1, stroke, strokeWidth: 2.0, dashed: dashed ? '7 5' : '', speedMult: 1.25, accent: stroke },
  ];
  if (!dashed) {
    steps.push({ type: 'path', d: pDouble, stroke, strokeWidth: 1.0, opacity: 0.25, speedMult: 2.2, accent: stroke });
  }
  if (title) steps.push({ type: 'text', x: mx, y: baseY, text: title, size: 16, weight: 700, fill: titleColor, anchor: 'middle' });
  if (sub) steps.push({ type: 'text', x: mx, y: baseY + 21, text: sub, size: 13, weight: 500, fill: subColor, anchor: 'middle' });
  if (sub2) steps.push({ type: 'text', x: mx, y: baseY + 40, text: sub2, size: 12.5, weight: 600, fill: sub2Color, anchor: 'middle' });
  return steps;
}

function makeCylinderSteps(
  cx: number,
  topY: number,
  rx: number,
  h: number,
  { stroke = INK.black, fill = '#ffffff', title = '', sub = '', subColor = INK.mint }: { stroke?: string; fill?: string; title?: string; sub?: string; subColor?: string } = {},
): DrawStep[] {
  const x1 = cx - rx;
  const x2 = cx + rx;
  const botY = topY + h;
  const bodyD = `M ${x1} ${topY} L ${x1} ${botY} Q ${cx} ${botY + 16} ${x2} ${botY} L ${x2} ${topY}`;
  const ellipseD = `M ${x1} ${topY} A ${rx} 11 0 1 0 ${x2} ${topY} A ${rx} 11 0 1 0 ${x1} ${topY}`;
  const fillD = `M ${x1} ${topY} A ${rx} 11 0 1 1 ${x2} ${topY} L ${x2} ${botY} Q ${cx} ${botY + 16} ${x1} ${botY} Z`;
  const steps: DrawStep[] = [
    { type: 'fill', d: fillD, fill, shadow: true },
    { type: 'path', d: bodyD, stroke, strokeWidth: 2.0, speedMult: 1.2, accent: stroke },
    { type: 'path', d: ellipseD, stroke, strokeWidth: 1.9, speedMult: 1.35, accent: stroke },
    { type: 'text', x: cx, y: topY + h * 0.57, text: title, size: 15, weight: 700, fill: INK.black, anchor: 'middle' },
  ];
  if (sub) {
    steps.push({ type: 'text', x: cx, y: topY + h * 0.57 + 19, text: sub, size: 12, weight: 600, fill: subColor, anchor: 'middle' });
  }
  return steps;
}

interface ArrowOpts {
  stroke?: string;
  dashed?: boolean;
  bend?: number;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  labelColor?: string;
  cross?: boolean;
}

function makeArrowSteps(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  {
    stroke = INK.black,
    dashed = false,
    bend = 0,
    label = '',
    labelDx = 0,
    labelDy = -10,
    labelColor = INK.muted,
    cross = false,
  }: ArrowOpts = {},
): DrawStep[] {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * bend;
  const cy = my + (dx / len) * bend;

  const tx = x2 - cx;
  const ty = y2 - cy;
  const tlen = Math.hypot(tx, ty) || 1;
  const ux = tx / tlen;
  const uy = ty / tlen;
  const headLen = 11;
  const hx1 = x2 - ux * headLen + uy * 5.6;
  const hy1 = y2 - uy * headLen - ux * 5.6;
  const hx2 = x2 - ux * headLen - uy * 5.6;
  const hy2 = y2 - uy * headLen + ux * 5.6;

  const lineD = `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
  const headD = `M ${hx1.toFixed(1)} ${hy1.toFixed(1)} L ${x2} ${y2} L ${hx2.toFixed(1)} ${hy2.toFixed(1)}`;

  const steps: DrawStep[] = [
    { type: 'path', d: lineD, stroke, strokeWidth: 1.95, dashed: dashed ? '6 5' : '', speedMult: 1.35, accent: stroke },
    { type: 'path', d: headD, stroke, strokeWidth: 1.95, speedMult: 1.9, accent: stroke },
  ];
  if (cross) {
    steps.push({ type: 'path', d: `M ${cx - 8} ${cy - 8} L ${cx + 8} ${cy + 8}`, stroke: INK.red, strokeWidth: 2.5, speedMult: 2.0, accent: INK.red });
    steps.push({ type: 'path', d: `M ${cx + 8} ${cy - 8} L ${cx - 8} ${cy + 8}`, stroke: INK.red, strokeWidth: 2.5, speedMult: 2.0, accent: INK.red });
  }
  if (label) {
    steps.push({ type: 'text', x: cx + labelDx, y: cy + labelDy, text: label, size: 12.5, weight: 700, fill: labelColor, anchor: 'middle' });
  }
  return steps;
}

function makeHighlightSteps(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  { color = INK.hlLav, penColor = '#b9a4ff', width = 13 }: { color?: string; penColor?: string; width?: number } = {},
): DrawStep[] {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 2;
  return [
    {
      type: 'path',
      d: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
      stroke: color,
      strokeWidth: width,
      highlighter: true,
      hlColor: penColor,
      speedMult: 1.45,
      layer: 'under',
    },
  ];
}

function makeNoteSteps(
  x: number,
  y: number,
  lines: string[],
  { color = INK.mint, size = 13.5 }: { color?: string; size?: number } = {},
): DrawStep[] {
  return lines.map((line, i) => ({
    type: 'text',
    x,
    y: y + i * 22,
    text: line,
    size,
    weight: i === 0 ? 700 : 500,
    fill: i === 0 ? color : INK.black,
    anchor: 'start',
  }));
}

export const SKETCH_DIAGRAMS: SketchDiagramSpec[] = [
  {
    key: 'dkv',
    tabLabel: '01. DKV Toll',
    swatch: '#b9a4ff',
    title: 'DKV Mobility — Pan-European GitOps Pattern',
    badge: 'AKS · ArgoCD · ESO · Private Ingress',
    detailHref: '/experiences/dkv-mobility-platform-devops',
    steps: [
      ...makeGroupSteps(288, 28, 680, 276, 'Azure Kubernetes Service (AKS · Pan-European Mobility & Toll Reference)', { stroke: INK.lavender, labelColor: INK.lavender, seed: 101 }),
      ...makeBoxSteps(28, 56, 204, 84, { seed: 11, title: 'GitOps Repos', sub: 'declarative Helm / K8s', sub2: 'single source of truth', subColor: INK.lavender }),
      ...makeBoxSteps(28, 192, 204, 84, { seed: 12, stroke: INK.amber, title: 'AI Patching Skill', sub: 'automated CVE triage', sub2: '80-85% faster PRs', subColor: INK.amber, sub2Color: INK.mint }),

      ...makeBoxSteps(316, 70, 194, 82, { seed: 13, stroke: INK.lavender, title: 'ArgoCD GitOps', sub: 'automated sync gates', sub2: '-89% release wait', subColor: INK.mint }),
      ...makeBoxSteps(568, 70, 194, 82, { seed: 14, title: 'Prod Workloads', sub: 'ConfigMap rollout', sub2: '15s -> 0s outage', sub2Color: INK.mint }),
      ...makeBoxSteps(792, 70, 152, 82, { seed: 15, stroke: INK.cobalt, title: 'Key Vault ESO', sub: 'external secrets', sub2: '0 plaintext charts', subColor: INK.cobalt }),

      ...makeBoxSteps(316, 196, 280, 80, { seed: 16, stroke: INK.mint, title: 'Private Endpoints + CDN Edge', sub: 'Terraform isolated private ingress', sub2: 'zero public storage exposure', sub2Color: INK.mint }),
      ...makeBoxSteps(640, 196, 304, 80, { seed: 18, stroke: INK.cobalt, title: 'Continuous Supply-Chain Security', sub: 'Snyk container + IaC scanning', sub2: 'zero blind spots · automated hygiene', subColor: INK.cobalt }),

      ...makeArrowSteps(234, 98, 312, 108, { label: 'auto-sync', labelDy: -11 }),
      ...makeArrowSteps(512, 111, 564, 111, { label: 'rollout', labelDy: -11 }),
      ...makeArrowSteps(790, 111, 766, 111, { stroke: INK.cobalt }),
      ...makeArrowSteps(234, 232, 312, 128, { stroke: INK.amber, bend: -16, label: 'auto PRs', labelColor: INK.amber, labelDx: -18, labelDy: -8 }),
      ...makeArrowSteps(468, 194, 594, 154, { stroke: INK.mint, bend: -6, label: 'private traffic', labelColor: INK.mint, labelDx: 30, labelDy: 16 }),
      ...makeArrowSteps(748, 154, 780, 192, { stroke: INK.cobalt, bend: -8 }),

      ...makeHighlightSteps(592, 137, 738, 137, { color: INK.hlMint, penColor: '#6ee7b7', width: 13 }),
      ...makeHighlightSteps(50, 260, 210, 260, { color: INK.hlLav, penColor: '#b9a4ff', width: 13 }),

      ...makeArrowSteps(445, 366, 445, 310, { stroke: INK.mint, bend: 7 }),
      ...makeNoteSteps(288, 392, [
        '(Public Enterprise Scale · 430k+ B2B Customers · 15+ Toll Domains · 50+ Countries)',
        '~279 release wait-hrs/yr returned · zero-downtime ConfigMap rollouts (15s -> 0s)',
        'private-only ingress via Terraform · Key Vault ESO · AI-assisted vulnerability remediation',
      ]),
    ],
  },
  {
    key: 'travel',
    tabLabel: '02. Hetzner K8s',
    swatch: '#6ee7b7',
    title: 'Travel Platform — AKS to Self-Managed Hetzner K8s',
    badge: 'kubeadm HA · Cilium · Gateway API · -82%',
    detailHref: '/projects/travel-platform',
    steps: [
      ...makeBoxSteps(22, 44, 198, 84, { seed: 21, stroke: INK.red, dashed: true, title: 'Legacy Azure AKS', sub: 'managed cloud spend', sub2: '+ nginx-ingress', titleColor: INK.red, subColor: INK.red }),
      ...makeBoxSteps(22, 194, 198, 84, { seed: 22, stroke: INK.lavender, title: 'ArgoCD AppSet', sub: 'Per-PR Previews', sub2: '7-day auto-teardown', subColor: INK.lavender }),
      ...makeGroupSteps(298, 26, 676, 286, 'Self-Managed Kubernetes on Hetzner Cloud (kubeadm HA · Cilium · MetalLB)', { stroke: INK.mint, labelColor: INK.mint, seed: 201 }),
      ...makeBoxSteps(324, 70, 212, 82, { seed: 23, stroke: INK.cobalt, title: 'Traefik v3 Gateway API', sub: '4-phase zero-downtime', sub2: 'cutover (CVE-2025-1974)', subColor: INK.cobalt }),
      ...makeBoxSteps(582, 70, 170, 82, { seed: 24, stroke: INK.amber, title: 'CrowdSec WAF', sub: 'CGNAT-tuned', sub2: 'ingress defense', subColor: INK.amber }),
      ...makeBoxSteps(784, 70, 162, 82, { seed: 25, title: 'Tempo + Grafana', sub: 'object-store', sub2: 'distributed tracing' }),
      ...makeBoxSteps(324, 200, 294, 84, { seed: 26, stroke: INK.lavender, title: '4 Isolated Nodepools', sub: 'system / workload / data / monitoring', sub2: 'taints + PodAntiAffinity (fixes P1 OOM)', subColor: INK.lavender, sub2Color: INK.mint }),
      ...makeCylinderSteps(826, 208, 84, 62, { stroke: INK.black, title: 'PostgreSQL HA', sub: 'streaming repl · PITR', subColor: INK.mint }),

      ...makeArrowSteps(222, 86, 320, 106, { stroke: INK.mint, bend: -12, label: '-82% cost', labelColor: INK.mint, labelDx: -14, labelDy: -16 }),
      ...makeArrowSteps(222, 236, 320, 242, { stroke: INK.lavender, label: 'GitOps', labelColor: INK.lavender, labelDx: -14, labelDy: -12 }),
      ...makeArrowSteps(538, 111, 578, 111, { stroke: INK.cobalt }),
      ...makeArrowSteps(754, 111, 780, 111, { stroke: INK.muted }),
      ...makeArrowSteps(448, 154, 448, 196, { stroke: INK.black }),
      ...makeArrowSteps(622, 242, 736, 242, { stroke: INK.mint, label: '~5m cutover', labelColor: INK.mint, labelDy: -13 }),

      ...makeHighlightSteps(224, 68, 290, 72, { color: INK.hlMint, penColor: '#6ee7b7', width: 13 }),
      ...makeHighlightSteps(350, 268, 594, 268, { color: INK.hlLav, penColor: '#b9a4ff', width: 12 }),

      ...makeArrowSteps(488, 368, 488, 318, { stroke: INK.mint, bend: -6 }),
      ...makeNoteSteps(298, 394, [
        '(Migration & Reliability Result)',
        '82% lower monthly infra cost · zero-downtime nginx -> Traefik Gateway API across 3 clusters',
        'scheduler-level nodepool isolation eliminated the P1 co-scheduled memory cascade permanently',
      ]),
    ],
  },
  {
    key: 'fintech',
    tabLabel: '03. FinTech SecOps',
    swatch: '#93c5fd',
    title: 'FinTech Banking — DevSecOps & Observability',
    badge: 'Trivy · Renovate · Prometheus · -98% CVEs',
    detailHref: '/projects/fintech-platform',
    steps: [
      ...makeBoxSteps(28, 62, 202, 86, { seed: 31, stroke: INK.cobalt, title: 'GitLab CI + Renovate', sub: 'Trivy Critical = block', sub2: 'base image auto-PRs', subColor: INK.cobalt }),
      ...makeBoxSteps(28, 194, 202, 80, { seed: 32, stroke: INK.amber, title: 'Daily Expiry Guard', sub: 'SP / OIDC check', sub2: '30 / 14 / 7d alerts', subColor: INK.amber }),
      ...makeGroupSteps(278, 28, 446, 274, 'Banking-Sector Kubernetes Cluster (AKS)', { stroke: INK.cobalt, labelColor: INK.cobalt, seed: 301 }),
      ...makeBoxSteps(304, 70, 164, 80, { seed: 33, stroke: INK.lavender, title: 'ArgoCD GitOps', sub: 'prune + selfHeal', sub2: 'Gateway API' }),
      ...makeBoxSteps(512, 70, 186, 80, { seed: 34, stroke: INK.mint, title: 'Trivy Operator', sub: 'runtime CVE scan', sub2: '-98% active CVEs', sub2Color: INK.mint }),
      ...makeBoxSteps(304, 194, 394, 80, { seed: 35, title: 'Hardened Workload Namespaces', sub: 'Pod Security Standards + CrowdSec WAF', sub2: 'isolated pentest staging environments', subColor: INK.cobalt }),
      ...makeGroupSteps(760, 28, 212, 274, 'Self-Hosted (-90% cost)', { stroke: INK.mint, labelColor: INK.mint, seed: 302 }),
      ...makeBoxSteps(782, 70, 168, 78, { seed: 36, stroke: INK.mint, title: 'Prometheus + Loki', sub: 'kube-prometheus', sub2: 'CVE metrics' }),
      ...makeBoxSteps(782, 194, 168, 78, { seed: 37, title: 'Grafana + Slack', sub: 'CVE dashboards', sub2: 'response < 1h', sub2Color: INK.mint }),

      ...makeArrowSteps(232, 106, 300, 106, { label: 'GitOps', labelDy: -11 }),
      ...makeArrowSteps(470, 110, 508, 110, { stroke: INK.lavender }),
      ...makeArrowSteps(605, 152, 605, 190, { stroke: INK.mint, label: 'scans', labelDx: 28, labelDy: 4 }),
      ...makeArrowSteps(700, 110, 778, 110, { stroke: INK.mint, label: 'metrics', labelDy: -11 }),
      ...makeArrowSteps(866, 150, 866, 190, { stroke: INK.black }),
      ...makeArrowSteps(232, 274, 852, 274, { stroke: INK.amber, dashed: true, bend: 58, label: 'prevents P2 expired-SP OIDC cascade', labelColor: INK.amber, labelDy: 22 }),

      ...makeHighlightSteps(532, 137, 678, 137, { color: INK.hlMint, penColor: '#6ee7b7', width: 13 }),
      ...makeHighlightSteps(774, 48, 948, 48, { color: INK.hlAmb, penColor: '#fcd34d', width: 13 }),

      ...makeNoteSteps(278, 396, [
        '(DevSecOps & FinOps Impact)',
        'Active CVEs cut 98% (150+ -> <5) · monitoring spend cut 90% with self-hosted stack',
        'P2 expired Service Principal cascade resolved in 1h35m & prevented via daily CI guard',
      ]),
    ],
  },
  {
    key: 'azure',
    tabLabel: '04. Azure IaC (-85%)',
    swatch: '#7dd3fc',
    title: 'Azure Infrastructure Automation',
    badge: 'Terraform · Python SDK · Helm · Key Vault · -85%',
    detailHref: '/projects/azure-automation',
    steps: [
      ...makeBoxSteps(26, 22, 444, 68, { seed: 41, stroke: INK.red, dashed: true, title: 'Before: Manual 4-Step Azure Portal', sub: 'Portal clicks -> App Reg -> Perms (30 min · clipboard secrets)', titleColor: INK.red, subColor: INK.red }),
      ...makeBoxSteps(524, 22, 444, 68, { seed: 42, stroke: INK.red, dashed: true, title: 'Before: Script-Based .tf + Scattered Tools', sub: 'hardcoded per-app ArgoCD scripts + Notion / Issue drift', titleColor: INK.red, subColor: INK.red }),

      ...makeGroupSteps(26, 138, 942, 166, 'Declarative Azure & GitOps Automation Pipeline (dev / stage / prod)', { stroke: INK.cobalt, labelColor: INK.cobalt, seed: 401 }),
      ...makeBoxSteps(48, 182, 184, 86, { seed: 43, stroke: INK.lavender, title: 'YAML / JSON Spec', sub: 'PR + Jira autolink', sub2: 'versioned in Git', subColor: INK.lavender }),
      ...makeBoxSteps(278, 182, 212, 86, { seed: 44, stroke: INK.cobalt, title: 'Terraform + Helm', sub: 'Python Azure SDK', sub2: 'reusable modules', subColor: INK.cobalt }),
      ...makeBoxSteps(536, 182, 198, 86, { seed: 45, title: 'Microsoft Entra ID', sub: 'App Registration', sub2: '+ API permissions', sub2Color: INK.mint }),
      ...makeCylinderSteps(862, 194, 82, 58, { stroke: INK.mint, title: 'Azure Key Vault', sub: '0 clipboard secrets', subColor: INK.mint }),

      ...makeArrowSteps(234, 224, 274, 224, { label: 'PR', labelDy: -10 }),
      ...makeArrowSteps(492, 224, 532, 224, { stroke: INK.cobalt, label: 'apply', labelDy: -10 }),
      ...makeArrowSteps(736, 224, 776, 224, { stroke: INK.mint, label: 'store', labelColor: INK.mint, labelDy: -10 }),
      ...makeArrowSteps(496, 94, 496, 134, { stroke: INK.mint, label: 'replaced by IaC (-85%)', labelColor: INK.mint, labelDx: 98, labelDy: 4 }),

      { type: 'path', d: 'M 44 36 L 452 78', stroke: INK.red, strokeWidth: 2.1, opacity: 0.65, speedMult: 2.2, accent: INK.red },
      { type: 'path', d: 'M 542 36 L 950 78', stroke: INK.red, strokeWidth: 2.1, opacity: 0.65, speedMult: 2.2, accent: INK.red },

      ...makeHighlightSteps(298, 254, 470, 254, { color: INK.hlLav, penColor: '#b9a4ff', width: 12 }),
      ...makeHighlightSteps(792, 244, 932, 244, { color: INK.hlMint, penColor: '#6ee7b7', width: 12 }),

      ...makeArrowSteps(488, 362, 488, 310, { stroke: INK.mint, bend: -5 }),
      ...makeNoteSteps(266, 388, [
        '(CloudCops · Azure Infrastructure & IaC Modernization)',
        'Single-push App Registration provisioning: 30 min -> under 5 min (-85%) with zero permission drift',
        'Helm-templated ArgoCD modules across dev / stage / prod · clean Git rollbacks + Jira traceability',
      ]),
    ],
  },
  {
    key: 'seame',
    tabLabel: '05. VW SEA:ME',
    swatch: '#fcd34d',
    title: 'VW SEA:ME — ARM64 Automotive CI/CD',
    badge: 'Buildx · QEMU · RPi4 · -70% Build',
    detailHref: '/experiences/seame-devops-engineer',
    steps: [
      ...makeBoxSteps(28, 72, 196, 86, { seed: 51, stroke: INK.lavender, title: 'C++ / Qt Repo', sub: 'embedded cluster UI', sub2: 'GitHub PR trigger', subColor: INK.lavender }),
      ...makeGroupSteps(266, 30, 444, 246, 'GitHub Actions Automated ARM64 Pipeline', { stroke: INK.cobalt, labelColor: INK.cobalt, seed: 501 }),
      ...makeBoxSteps(294, 72, 184, 84, { seed: 52, stroke: INK.cobalt, title: 'Docker Buildx', sub: 'QEMU ARM64 emul.', sub2: 'layer cache (-70%)', sub2Color: INK.mint }),
      ...makeBoxSteps(512, 72, 174, 84, { seed: 53, stroke: INK.amber, title: 'Static + Unit Gate', sub: 'deterministic builds', sub2: 'auto artifact tag', subColor: INK.amber }),
      ...makeBoxSteps(294, 184, 392, 68, { seed: 54, stroke: INK.mint, title: 'GHCR Signed ARM64 Registry', sub: 'immutable releases · zero manual SD flashing', subColor: INK.mint }),
      ...makeGroupSteps(748, 30, 224, 246, 'Automotive Test Bench', { stroke: INK.mint, labelColor: INK.mint, seed: 502 }),
      ...makeBoxSteps(772, 76, 176, 80, { seed: 55, title: 'Raspberry Pi 4', sub: 'CAN-bus telemetry', sub2: '60fps Qt cluster' }),
      ...makeBoxSteps(772, 180, 176, 72, { seed: 56, stroke: INK.red, dashed: true, title: 'Manual SD Flash', sub: '(replaced by OTA)', titleColor: INK.red, subColor: INK.red }),

      ...makeArrowSteps(226, 114, 290, 114, { label: 'PR', labelDy: -10 }),
      ...makeArrowSteps(480, 114, 508, 114, { stroke: INK.cobalt }),
      ...makeArrowSteps(596, 158, 596, 180, { stroke: INK.mint }),
      ...makeArrowSteps(690, 214, 768, 126, { stroke: INK.mint, bend: 14, label: 'pull ARM64', labelColor: INK.mint, labelDx: 10, labelDy: -12 }),

      { type: 'path', d: 'M 786 190 L 934 242', stroke: INK.red, strokeWidth: 2.2, opacity: 0.75, speedMult: 2.0, accent: INK.red },
      { type: 'path', d: 'M 934 190 L 786 242', stroke: INK.red, strokeWidth: 2.2, opacity: 0.75, speedMult: 2.0, accent: INK.red },

      ...makeHighlightSteps(316, 142, 456, 142, { color: INK.hlMint, penColor: '#6ee7b7', width: 13 }),
      ...makeHighlightSteps(318, 236, 660, 236, { color: INK.hlLav, penColor: '#b9a4ff', width: 12 }),

      ...makeArrowSteps(488, 356, 488, 282, { stroke: INK.mint, bend: -6 }),
      ...makeNoteSteps(266, 384, [
        '(Embedded DevOps Result · Wolfsburg)',
        '70% faster ARM64 builds via cached Docker Buildx + QEMU cross-compilation',
        'zero manual SD-card flashing — reproducible container deploys directly to Raspberry Pi 4',
      ]),
    ],
  },
  {
    key: 'transcendence',
    tabLabel: '06. ft_transcendence',
    swatch: '#f9a8d4',
    title: 'ft_transcendence — Docker Compose, Vault & ELK',
    badge: 'Nginx WAF · Django · Vault · ELK · Grafana',
    detailHref: '/projects/ft-transcendence',
    steps: [
      ...makeBoxSteps(18, 92, 162, 86, { seed: 71, title: 'Browser Clients', sub: 'HTTPS :443 + wss://', sub2: 'live Pong & chat', subColor: INK.cobalt }),
      ...makeGroupSteps(228, 26, 456, 274, 'Docker Compose app_network (Internal mkcert TLS Everywhere)', { stroke: INK.lavender, labelColor: INK.lavender, seed: 701 }),
      ...makeBoxSteps(250, 68, 174, 82, { seed: 72, stroke: INK.cobalt, title: 'Nginx + ModSec', sub: 'TLS :443 · OWASP CRS', sub2: 'SPA + WS proxy', subColor: INK.cobalt }),
      ...makeBoxSteps(472, 68, 192, 82, { seed: 73, stroke: INK.lavender, title: 'Django + Node App', sub: ':8443 · Pong & OAuth', sub2: 'WebSocket rooms', subColor: INK.lavender }),
      ...makeBoxSteps(250, 192, 182, 82, { seed: 74, stroke: INK.amber, title: 'HashiCorp Vault', sub: 'TLS :8200 · IPC_LOCK', sub2: 'runtime secrets', subColor: INK.amber }),
      ...makeCylinderSteps(568, 200, 74, 56, { stroke: INK.black, title: 'PostgreSQL', sub: ':5432 · healthcheck', subColor: INK.mint }),
      ...makeGroupSteps(744, 26, 232, 274, 'Observability & Logs (TLS)', { stroke: INK.mint, labelColor: INK.mint, seed: 702 }),
      ...makeBoxSteps(764, 68, 192, 82, { seed: 75, stroke: INK.mint, title: 'ELK Log Pipeline', sub: 'Logstash -> ES :9200', sub2: 'Kibana :5601', subColor: INK.mint }),
      ...makeBoxSteps(764, 192, 192, 82, { seed: 76, stroke: INK.cobalt, title: 'Prometheus + Grafana', sub: 'Node Exporter :9100', sub2: 'live dashboards :3000', subColor: INK.cobalt }),

      ...makeArrowSteps(182, 134, 246, 114, { stroke: INK.cobalt, label: 'TLS', labelDx: -10, labelDy: -12 }),
      ...makeArrowSteps(426, 109, 468, 109, { stroke: INK.lavender, label: 'wss', labelColor: INK.lavender, labelDy: -10 }),
      ...makeArrowSteps(434, 224, 518, 154, { stroke: INK.amber, bend: -12, label: 'tokens', labelColor: INK.amber, labelDx: -14, labelDy: -6 }),
      ...makeArrowSteps(568, 152, 568, 186, { stroke: INK.black }),
      ...makeArrowSteps(666, 104, 760, 104, { stroke: INK.mint, label: 'logs', labelColor: INK.mint, labelDy: -10 }),
      ...makeArrowSteps(666, 228, 760, 228, { stroke: INK.cobalt, label: 'metrics', labelColor: INK.cobalt, labelDy: -11 }),

      ...makeHighlightSteps(266, 136, 408, 136, { color: INK.hlLav, penColor: '#b9a4ff', width: 12 }),
      ...makeHighlightSteps(268, 260, 414, 260, { color: INK.hlAmb, penColor: '#fcd34d', width: 12 }),
      ...makeHighlightSteps(782, 136, 938, 136, { color: INK.hlMint, penColor: '#6ee7b7', width: 12 }),

      ...makeArrowSteps(468, 362, 468, 306, { stroke: INK.lavender, bend: -6 }),
      ...makeNoteSteps(266, 388, [
        '(42 Capstone · DevOps & Team Lead · github.com/sejoonkimmm/ft_transcendence)',
        'End-to-end internal TLS via mkcert CA · HashiCorp Vault secret injection · ModSecurity OWASP CRS',
        'Centralized ELK logging (Nginx + Django logs) paired with Prometheus, Node Exporter & Grafana',
      ], { color: INK.lavender, size: 13.5 }),
    ],
  },
];

export const SKETCH_BY_KEY: Record<DiagramKey, SketchDiagramSpec> = SKETCH_DIAGRAMS.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<DiagramKey, SketchDiagramSpec>,
);
