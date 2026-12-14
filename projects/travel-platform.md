---
title: "Travel Agency Platform (B2B, B2C) — Self-Managed K8s & GitOps"
date: "March 2025 — August 2026"
description: "Migrated a B2B/B2C Dubai travel platform off Azure AKS to self-managed Kubernetes on Hetzner (−82% cost), executed zero-downtime NGINX to Traefik Gateway API cutover, and automated per-PR previews."
tags: ["Kubernetes", "ArgoCD", "GitOps", "Traefik", "Gateway API", "Cilium"]
readTime: "4 min read"
---

Platform and reliability engineering for a Dubai-based B2B/B2C travel platform at CloudCops GmbH.

![Travel Platform Self-Managed Kubernetes Architecture](/images/architecture/travel-k8s-migration.png)

## Cloud Migration: Azure AKS → Self-Managed Hetzner K8s (−82% Cost)

Managed cloud costs were growing faster than traffic. I led the migration off Azure AKS onto a self-managed `kubeadm` HA cluster on Hetzner Cloud using **Cilium CNI** and **MetalLB + Hetzner Cloud Controller Manager**, replacing managed Azure services piece by piece:

- **Identity & TLS**: cert-manager + HashiCorp Vault replacing AAD pod identity.
- **Database cutover**: Self-hosted PostgreSQL HA with WAL archiving and point-in-time recovery (PITR). Cutover ran via streaming replication with lag validation, keeping write unavailability to **~5–10 minutes** instead of a full outage.
- **Disaster recovery**: Velero scheduled PVC backups and tested restore drills.
- **Result**: **82% reduction** in steady-state monthly infrastructure cost.

## Zero-Downtime Gateway API Migration & Reliability

- **NGINX → Traefik v3 Gateway API**: Triggered by CVE-2025-1974, migrated three clusters through a 4-phase rollout (parallel deploy, dual-stack validation, DNS cutover with pre-lowered TTL, nginx removal) with zero dropped requests.
- **Eliminating P1 OOM cascades**: After PostgreSQL, RabbitMQ, and Typesense co-scheduled onto a single node and spiked error rates ~400× under memory pressure, split the cluster into `system / workload / data / monitoring` nodepools enforced with taints, `PodAntiAffinity`, and zone-aware `TopologySpreadConstraints`.
- **ArgoCD GitOps & Per-PR Previews**: Consolidated fragmented manifests with Kustomize overlays and deployed an ArgoCD `ApplicationSet` spinning up isolated per-PR preview subdomains backed by PII-sanitized staging snapshots and 7-day auto-teardown.
- **Security & Tracing**: CrowdSec WAF on ingress (tuned against CGNAT false positives) and Tempo distributed tracing on object storage.
