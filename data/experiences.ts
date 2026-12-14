import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'dkv-mobility-platform-devops',
    title: 'Sejoon Kim — Platform & DevOps Engineer at DKV Mobility',
    organization: 'DKV Mobility',
    role: 'Platform & DevOps Engineer',
    period: 'September 2026 — Present',
    location: 'Düsseldorf, Germany',
    description:
      'Operating and hardening high-traffic AKS infrastructure supporting DKV Mobility’s pan-European toll & mobility platform (430,000+ active B2B customers across 50+ European countries and 15+ toll domains). Cut manual release gates by 83% and wait time by 89%, eliminated 15s ConfigMap rollout outages, closed 100% of public storage exposure via Terraform Private Endpoints, and built an AI-assisted patching workflow clearing 100% of Critical CVEs.',
    logo: '/logos/azure.svg',
    tags: ['AKS', 'ArgoCD', 'Terraform', 'Zero-Trust', 'Snyk', 'ESO'],
  },
  {
    id: 'cloudcops-devops-engineer',
    title: 'Sejoon Kim — Platform & DevOps Engineer at CloudCops GmbH',
    organization: 'CloudCops GmbH',
    role: 'Platform & DevOps Engineer',
    period: 'March 2025 — August 2026',
    location: 'Bielefeld, Germany',
    description:
      'Architected multi-client Kubernetes platforms, GitOps delivery pipelines, and DevSecOps automation across fintech, travel, and enterprise Azure engagements. Cut cloud infrastructure spend by 82% via self-managed Kubernetes migration, reduced active CVEs by 98%, and lowered monitoring spend by 90% through self-hosted observability.',
    logo: '/logos/cloudcops.svg',
    tags: ['Kubernetes', 'ArgoCD', 'GitOps', 'DevSecOps', 'FinOps', 'Observability'],
  },
  {
    id: 'seame-devops-engineer',
    title: 'Sejoon Kim — DevOps Engineer at Volkswagen SEA:ME',
    organization: 'Volkswagen SEA:ME',
    role: 'DevOps Engineer · Open Source Contributor',
    period: 'July 2024 — December 2024',
    location: 'Wolfsburg, Germany',
    description:
      'Open-source contributor on SEA:ME, a Volkswagen-sponsored in-vehicle infotainment ecosystem. Built the containerized ARM cross-compilation toolchain and automated hardware CI/CD pipeline, cutting first-build contributor onboarding from 1–2 days to 1–2 hours.',
    logo: '/logos/volkswagen.svg',
    tags: ['Automotive', 'ARM Cross-Build', 'CI/CD', 'Docker', 'Embedded'],
  },
  {
    id: '42seoul-student-council-president',
    title: 'Sejoon Kim — École 42 (42 Seoul · 42 Wolfsburg)',
    organization: 'École 42 (42 Seoul · 42 Wolfsburg)',
    role: 'Systems Engineering · Student Council President',
    period: 'November 2022 — 2024',
    location: 'Seoul, Korea → Wolfsburg, Germany',
    description:
      'Intensive peer-to-peer computer science curriculum covering C/C++, Unix systems, networking, Docker, and Kubernetes orchestration (Inception-of-things, ft_transcendence). Elected Student Council President at 42 Seoul before transferring to 42 Wolfsburg in Germany.',
    logo: '/logos/42seoul.svg',
    tags: ['C/C++', 'Linux', 'K3s/K3d', 'Leadership', 'Systems'],
  },
  {
    id: 'army-aviation-flight-engineer',
    title: 'Sejoon Kim — IT & Security Administrator at ROK Army Aviation',
    organization: 'Republic of Korea Army Aviation',
    role: 'IT & Security Administrator (NCO)',
    period: 'July 2017 — August 2022',
    location: 'Chungcheong, Korea',
    description:
      'Five years managing battalion IT operations, security compliance, and DELIS military logistics ERP infrastructure — forging operational rigor, incident discipline, and a security-first engineering mindset.',
    logo: '/logos/army-aviation.svg',
    tags: ['IT Operations', 'Security Compliance', 'ERP Systems', '5 Years'],
  },
];

export function getExperiences(): Experience[] {
  return experiences;
}

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((exp) => exp.id === id);
}
