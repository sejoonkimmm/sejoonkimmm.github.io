---
title: "Azure Infrastructure Automation"
date: "March 2025 — December 2025"
description: "Automated Azure App Registrations (−85% lead time), replaced script-based Terraform ArgoCD setups with versioned Helm modules, and unified Jira PR/IaC traceability."
tags: ["Azure", "Terraform", "Helm", "ArgoCD", "Jira", "Python"]
readTime: "3 min read"
---

Internal platform tooling built at CloudCops GmbH to remove manual Azure Portal bottlenecks and drift across client clusters.

![Azure App Registration & Helm IaC Architecture](/images/architecture/azure-automation-architecture.png)

## Azure App Registration Automation (−85% Lead Time)

Provisioning new Entra ID App Registrations previously meant 30 minutes of manual Azure Portal clicks across API permissions, admin consent, and secret copy-pasting.

- Replaced the 4-step manual flow with a declarative config spec driving **Terraform + Python Azure SDK** automation.
- Automatically configures App Registrations, API permissions, and stores generated credentials straight into **Azure Key Vault** — zero clipboard secret handling.
- Provisioning dropped from **30 minutes to under 5 minutes (−85%)** with repeatable permission baselines.

## Script-Based Terraform → Versioned Helm Modules

- Replaced per-app hardcoded `.tf` ArgoCD scripts with parameterized, versioned **Helm charts** supporting dev / staging / production values files, Gateway API routes, and clean Git rollbacks.
- Consolidated scattered Notion notes and GitHub Issues into unified **Jira workflows** with repository autolinks tying pull requests, Terraform changes, and security tickets together.
