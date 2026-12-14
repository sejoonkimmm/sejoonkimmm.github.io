import { Certification } from '@/types';

const certifications: Certification[] = [
  {
    id: 'aws-devops-professional',
    name: 'AWS Certified DevOps Engineer — Professional',
    provider: 'Amazon Web Services',
    description:
      'Validates advanced technical expertise in provisioning, operating, and managing distributed application systems and CI/CD automation on AWS (DOP-C02).',
    logo: '/logos/dop_icon.png',
    issueDate: '2024-09-01',
    expiryDate: '2027-09-01',
    credentialId: 'DOP-C02',
    verificationUrl:
      'https://www.credly.com/badges/a95b1cc2-96ea-4879-812e-decd2c0c0c39/public_url',
    skills: ['AWS', 'DevOps', 'CI/CD', 'Infrastructure as Code', 'Monitoring', 'Security'],
    level: 'Professional',
  },
  {
    id: 'azure-solution-architect-expert',
    name: 'Microsoft Azure Solutions Architect Expert',
    provider: 'Microsoft',
    description:
      'Expertise in designing resilient, secure, and cost-optimized cloud architectures on Microsoft Azure (AZ-305).',
    logo: '/logos/305_icon.webp',
    issueDate: '2025-09-01',
    credentialId: 'AZ-305',
    verificationUrl:
      'https://learn.microsoft.com/en-us/users/sejoonkim-9926/credentials/992207e8a86ee2dc?ref=https%3A%2F%2Fwww.linkedin.com%2F',
    skills: ['Azure', 'Solution Architecture', 'Cloud Design', 'Security', 'Cost Optimization', 'Migration'],
    level: 'Expert',
  },
  {
    id: 'kubernetes-cka',
    name: 'Certified Kubernetes Administrator (CKA)',
    provider: 'Cloud Native Computing Foundation',
    description:
      'Hands-on production certification validating Kubernetes cluster architecture, networking, security, troubleshooting, and lifecycle administration.',
    logo: '/logos/cka_icon.png',
    issueDate: '2024-07-01',
    credentialId: 'CKA',
    verificationUrl:
      'https://www.credly.com/badges/fa890236-549c-40ce-b957-5e748629696b',
    skills: ['Kubernetes', 'Container Orchestration', 'Networking', 'Security', 'Troubleshooting', 'Storage'],
    level: 'Associate',
  },
  {
    id: 'azure-administrator-associate',
    name: 'Microsoft Azure Administrator Associate',
    provider: 'Microsoft',
    description:
      'Operational proficiency in implementing, managing, and securing identity, governance, storage, compute, and virtual networks in Azure (AZ-104).',
    logo: '/logos/104_icon.svg',
    issueDate: '2025-08-01',
    credentialId: 'AZ-104',
    verificationUrl:
      'https://learn.microsoft.com/en-us/users/sejoonkim-9926/credentials/bc891447554aea83?ref=https%3A%2F%2Fwww.linkedin.com%2F',
    skills: ['Azure', 'Virtual Networks', 'Storage', 'Identity Management', 'Governance'],
    level: 'Associate',
  },
  {
    id: 'porsche-digital-campus-challenge-2025',
    name: 'Porsche Digital Campus Challenge 2025 Final Winner',
    provider: 'Porsche Digital',
    description:
      'Represented Germany in the Brand Experience category and achieved 1st place among 196 competing teams.',
    logo: '/logos/porsche.webp',
    issueDate: '2025-02-01',
    credentialId: '1st / 196',
    verificationUrl: 'https://campus.porsche.digital/projects/digital-campus',
    skills: ['Innovation', 'Digital Transformation', 'Problem Solving', 'Technology Leadership'],
    level: 'Expert',
  },
];

export function getCertifications(): Certification[] {
  return certifications;
}

export function getCertificationById(id: string): Certification | undefined {
  return certifications.find((cert) => cert.id === id);
}
