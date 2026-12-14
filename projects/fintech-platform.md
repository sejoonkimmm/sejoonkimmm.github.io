---
title: "Fintech Platform (B2C) — DevSecOps & Self-Hosted Observability"
date: "March 2025 — August 2026"
description: "Hardened Kubernetes DevSecOps infrastructure for a banking-sector client: −98% active CVEs via Trivy CI/runtime gates, −90% monitoring spend via self-hosted Prometheus/Grafana/Loki, and credential expiry automation."
tags: ["DevSecOps", "Kubernetes", "Trivy", "CrowdSec", "Prometheus", "Grafana", "ArgoCD"]
readTime: "4 min read"
---

Security automation and observability engineering for a European banking-sector B2C platform on Azure AKS.

![Fintech DevSecOps & Observability Architecture](/images/architecture/fintech-devsecops-architecture.png)

## Vulnerability Management (−98% Active CVEs)

Inherited workloads carried 150+ active CVEs with no automated enforcement. Built a closed loop from PR to running pod:

- **CI Gate (GitLab CI)**: Trivy scans fail merges on Critical findings and surface High findings early.
- **Runtime Visibility**: Deployed **Trivy Operator** via ArgoCD (`prune` + `selfHeal`) across workload namespaces, exporting per-image CVE metrics directly into Prometheus.
- **Continuous Hygiene**: Automated base-image updates with Renovate, paired with Kubernetes **Pod Security Standards (PSS)** and **CrowdSec WAF**.
- **Result**: Active production CVEs dropped **98%** (150+ → <5), with security response time falling from 24 hours to under 1 hour.

## Self-Hosted Observability (−90% Spend)

Replaced SaaS monitoring with self-hosted **kube-prometheus-stack** (Prometheus, Grafana, Alertmanager, Loki), keeping full CVE dashboards, compliance trend panels, and Slack alerting at **90% lower monthly cost**.

## P2 Identity-Cascade Postmortem & Prevention

A single expired Azure Service Principal broke ArgoCD OIDC, Grafana OIDC, Alertmanager OAuth2-Proxy, and External Secrets Operator at the same time.

1. Recovered all four systems in **1h35m** and codified the recovery into a 4-module Terragrunt runbook.
2. Eliminated the failure class with a daily CI workflow alerting at **30 / 14 / 7 days** before credential expiration.
3. Replicated the Traefik Gateway API ingress migration from the travel platform onto AKS, proving cross-tenant reusability.
