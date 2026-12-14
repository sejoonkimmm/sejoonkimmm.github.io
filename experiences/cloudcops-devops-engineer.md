---
title: "Platform & DevOps Engineer — CloudCops GmbH"
organization: "CloudCops GmbH"
role: "Platform & DevOps Engineer"
period: "March 2025 — August 2026"
location: "Bielefeld, Germany"
description: "Platform, DevOps, and backend engineering across CloudCops' Kubernetes portfolio. Cut cloud spend 82% via self-managed K8s migration, active CVEs 98% via security automation, and monitoring spend 90% by self-hosting observability."
logo: "/logos/cloudcops.svg"
tags: ["Kubernetes", "ArgoCD", "GitOps", "DevSecOps", "FinOps", "Python"]
---

CloudCops operates its own product portfolio alongside client platforms: a B2B/B2C travel platform, a banking-sector fintech platform, and internal Azure tooling. Small team, real production traffic, and no wall between the person who builds the platform and the person who gets paged when it breaks.

## Travel Platform — Cloud Migration & Reliability

The biggest call on this product was leaving managed cloud. I led the migration from Azure AKS to self-managed Kubernetes on Hetzner Cloud (`kubeadm` HA control plane, Cilium CNI, MetalLB with Hetzner CCM), replacing Azure-managed primitives one by one (cert-manager + Vault, self-hosted PostgreSQL with streaming replication and PITR, Velero for PVC backups).

![Travel Platform Self-Managed Kubernetes Architecture](/images/architecture/travel-k8s-migration.png)

- **82% lower monthly infrastructure cost** post-migration, holding database cutover write unavailability to ~5–10 minutes via PostgreSQL streaming replication with lag validation.
- **Zero-downtime Gateway API cutover**: Migrated three clusters from `nginx-ingress` to **Traefik v3 on Kubernetes Gateway API** (4-phase dual-stack rollout with pre-lowered DNS TTL), triggered by CVE-2025-1974.
- **P1 incident → scheduler-level fix**: PostgreSQL, RabbitMQ, and Typesense had co-scheduled onto a single node that went `NotReady` under memory pressure, spiking error rates ~400×. Split the cluster into dedicated `system / workload / data / monitoring` nodepools with taints, `PodAntiAffinity`, and zone-aware `TopologySpreadConstraints`.
- **Per-PR preview environments**: ArgoCD `ApplicationSet` reacting to GitHub PRs with PII-sanitized staging snapshots, subdomain ingress, namespace quotas, and 7-day auto-teardown.
- **Backend ownership (2026)**: Evaluated 7 OCR engines, shipped an Azure Document Intelligence passport-scanning API in Python/Django with GDPR field-level encryption, audit logging, and 30-day retention cleanup, and moved blocking 30s OCR calls off sync Gunicorn workers onto async Celery + Redis workers.

## Fintech Platform — DevSecOps & Self-Hosted Observability

![Fintech DevSecOps & Observability Architecture](/images/architecture/fintech-devsecops-architecture.png)

- **98% CVE reduction**: Deployed Trivy Operator for runtime scanning, GitLab CI gates blocking Critical findings, and Renovate for base-image updates.
- **90% lower monitoring cost**: Replaced Grafana SaaS with self-hosted `kube-prometheus-stack` (Prometheus, Grafana, Alertmanager, Loki) with full parity.
- **P2 identity-cascade incident (1h35m recovery)**: One expired Azure Service Principal broke ArgoCD OIDC, Grafana OIDC, Alertmanager OAuth2-Proxy, and External Secrets Operator simultaneously. Authored a 4-module Terragrunt recovery runbook, then eliminated the failure class with a daily expiry guard alerting at 30/14/7 days.
- **Cross-tenant pattern reuse**: Replicated the Gateway API ingress migration onto the fintech AKS cluster, validating the platform pattern across unrelated environments.

## Internal Azure IaC Automation

- Cut **Azure App Registration** provisioning by **85%** (30 min manual portal steps → under 5 min single-push automation with Key Vault secret storage).
- Reworked script-based Terraform ArgoCD setups into versioned Helm-based modules with Gateway API support and clean rollback.

## Impact Summary

| Outcome | Measured Result |
|---|---|
| Travel platform cloud cost | −82% via AKS → self-managed Hetzner K8s |
| Fintech active CVEs | −98% (Trivy CI + runtime + Renovate) |
| Fintech monitoring spend | −90% via self-hosted Prometheus/Grafana/Loki |
| Azure App Registration lead time | −85% (30 min → <5 min) |
| P2 expired-SP outage | Recovered in 1h35m, prevented via daily expiry alerts |
