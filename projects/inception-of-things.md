---
title: "Inception-of-Things (42 Wolfsburg)"
date: "2024"
description: "Hands-on Kubernetes and GitOps systems project at 42 Wolfsburg: multi-VM Vagrant K3s clusters, Traefik host routing, and K3d + ArgoCD declarative synchronization."
tags: ["Kubernetes", "K3s", "K3d", "ArgoCD", "Vagrant", "GitOps"]
readTime: "3 min read"
---

42 Network infrastructure track project built from bare virtual machines up to a working GitOps deployment pipeline.

![Inception-of-Things K3s & ArgoCD GitOps Architecture](/images/architecture/iot-k3s-architecture.png)

## Scope

1. **Multi-node K3s on Vagrant**: Automated provisioning of a K3s server VM (control plane) and K3s agent VM (worker) over a private virtual network with deterministic bootstrap scripts.
2. **Ingress & Multi-App Routing**: Deployed three web workloads behind K3s's Traefik Ingress controller using host-based routing (`app1.com`, `app2.com`, and fallback default backend) and replica scaling.
3. **K3d + ArgoCD GitOps (plus local GitLab bonus)**: Replaced imperative `kubectl apply` with an ArgoCD-managed K3d cluster watching a Git manifest repository — pushing a tag change (`v1 → v2`) automatically reconciles the `dev` namespace with `prune` and `selfHeal`.

## Why It Mattered

This was the bridge from Linux/Docker fundamentals into declarative Kubernetes operations — the exact GitOps reconciliation pattern I later scaled to production clusters at CloudCops and DKV Mobility.
