---
title: "Platform & DevOps Engineer — DKV Mobility"
organization: "DKV Mobility"
role: "Platform & DevOps Engineer"
period: "September 2026 — Present"
location: "Düsseldorf, Germany"
description: "Platform & DevOps engineering for DKV Mobility's pan-European toll & mobility platform (430,000+ B2B customers across 50+ countries and 15+ European toll domains): zero-downtime ConfigMap rollouts, −89% release gate wait, Private Endpoints, Key Vault ESO, and AI-assisted CVE remediation."
logo: "/logos/azure.svg"
tags: ["AKS", "ArgoCD", "Terraform", "Zero-Trust", "Snyk", "ESO"]
---

Platform and reliability engineering for **DKV Mobility's pan-European toll & mobility ecosystem** — part of Europe's leading B2B on-the-road payment and toll settlement platform serving **430,000+ active fleet customers across 50+ European countries** (including **15+ interoperable European toll domains**, major bridges, and tunnels, handling ~€20B in annual transaction volume).

At that traffic and business footprint, every manual release gate, rollout blip, or exposed endpoint compounds across European logistics fleets. My focus is turning fragile operational work into repeatable, zero-downtime platform primitives on Azure Kubernetes Service (AKS).

![DKV Mobility Platform & Zero-Trust Architecture](/images/architecture/dkv-platform-architecture.png)

## Release Velocity & Zero-Downtime Rollouts

- **Eliminated ConfigMap rollout outages (15s → 0s)**: Rolling out configuration changes previously caused ~15-second service blips across production toll workloads. Standardized rollout behavior fleet-wide so config updates land with zero dropped traffic (**−100% rollout outage**).
- **Removed manual release bottlenecks**: Standardized declarative ArgoCD GitOps delivery across production environments, cutting manual release gates by **83%** and gate wait time by **89%** — returning **~279 wait-hours/year** to product engineering teams.

## Zero-Trust Hardening & Secret Posture

- **Network isolation (−100% public storage exposure)**: Replaced legacy public storage access with Terraform-managed **Azure Private Endpoints** behind CDN isolation.
- **Secret management (−100% plaintext chart secrets)**: Migrated hardcoded and plaintext Helm chart secrets onto **Azure Key Vault + External Secrets Operator (ESO)**.
- **Supply-chain visibility (−100% scan blind spots, −84% outdated images)**: Closed remaining Snyk scanning gaps across the platform and systematically updated outdated CVE-bearing base images.

## AI-Assisted Fleet Remediation

- Manual vulnerability and dependency patching does not keep pace across a large European production platform. Built an AI-assisted patching workflow that compressed manual remediation effort by **80–85%**, eliminating **100% of Critical CVEs** and reducing **High CVEs by 89.5%**.

## Measured Impact

| Area | Baseline → After |
|---|---|
| Platform footprint | 430k+ B2B fleet customers · 50+ European countries · 15+ toll domains |
| ConfigMap rollout outage | 15s → 0s (−100%) across production toll workloads |
| Manual release gates & wait time | −83% gates · −89% wait (~279 hrs/yr saved) |
| Fleet CVE remediation (AI workflow) | −100% Critical · −89.5% High · 80–85% effort compression |
| Public storage & plaintext secrets | −100% eliminated via Terraform Private Endpoints & ESO |
| Scan coverage & outdated base images | 0 blind spots · −84% stale CVE images |
