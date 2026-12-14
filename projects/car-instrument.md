---
title: "SEA:ME — Vehicle Instrument Cluster CI/CD"
date: "July 2024 — December 2024"
description: "Containerized ARM cross-compilation toolchain and GitHub Actions CI/CD for a Volkswagen-sponsored C++ / Qt 6 automotive instrument cluster targeting Raspberry Pi hardware."
tags: ["Automotive", "CI/CD", "Docker", "ARM", "QEMU", "GitHub Actions"]
readTime: "3 min read"
---

Build engineering and automated hardware delivery for a C++ / Qt 6 automotive instrument cluster built inside the Volkswagen-sponsored **SEA:ME** program in Wolfsburg.

![SEA:ME Containerized ARM Cross-Compilation Pipeline](/images/architecture/seame-arm-cicd.png)

## Problem

Cross-compiling Qt 6 and C++ for ARM Raspberry Pi OS broke differently on every contributor's laptop (macOS, Linux, Windows/WSL). New contributors routinely burned 1–2 days just trying to produce a first runnable binary.

## Architecture & Implementation

- **Single-command Docker cross-toolchain**: Bundled CMake, C++ / Qt 6, and the ARM GCC cross-compiler with **QEMU user-mode emulation** so any host OS builds and executes ARM binaries identically.
- **Cached PR CI**: Built GitHub Actions workflows with Docker BuildKit layer caching and `actions/cache`, running ARM builds and QEMU checks on every pull request without requiring physical hardware.
- **Hardware release packaging**: Automated versioned tarball releases deployed directly onto physical **PiRacer** (Raspberry Pi OS ARM) dev kits.

## Outcome

- Cut first-build contributor onboarding from **1–2 days to 1–2 hours (~90% reduction)** across macOS, Linux, and WSL.
- Enabled contributors without physical dev kits to validate ARM builds continuously on every PR.
