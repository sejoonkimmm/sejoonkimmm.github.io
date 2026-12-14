---
title: "DevOps Engineer — Volkswagen SEA:ME"
organization: "Volkswagen SEA:ME"
role: "DevOps Engineer · Open Source Contributor"
period: "July 2024 — December 2024"
location: "Wolfsburg, Germany"
description: "Open-source contributor on SEA:ME, a Volkswagen-sponsored in-vehicle infotainment project. Built the containerized ARM cross-compilation pipeline and CI that cut first-build onboarding from 1–2 days to 1–2 hours."
logo: "/logos/volkswagen.svg"
tags: ["Automotive", "ARM Cross-Build", "CI/CD", "Docker", "Embedded"]
---

SEA:ME (Software Engineering in Automotive and Mobility Ecosystems) is a Volkswagen-sponsored engineering program in Wolfsburg where teams build automotive software against physical Raspberry Pi–based PiRacer dev kits rather than simulators.

![SEA:ME Containerized ARM Cross-Compilation Pipeline](/images/architecture/seame-arm-cicd.png)

## The Problem

I owned the build and CI side of a C++ / Qt 6 in-vehicle infotainment project targeting ARM. Every new contributor lost their first 1–2 days fighting cross-compilation toolchains — macOS, Linux, and Windows/WSL each broke in their own way before anyone could run a single line of code.

## What I Built

- **Containerized ARM cross-toolchain**: Packaged CMake, C++ / Qt 6, and the ARM cross-compiler into a single Docker image with **QEMU user-mode emulation**, allowing x86 and Apple Silicon laptops to build and execute ARM binaries identically. First-build onboarding dropped from **1–2 days to 1–2 hours (~90% reduction)**.
- **Cached GitHub Actions CI for ARM**: Built PR workflows targeting Raspberry Pi OS with Docker BuildKit layer caching and `actions/cache` so contributors got fast incremental builds and full QEMU integration checks even without physical hardware on their desk.
- **Release packaging & handover**: Shipped versioned release tarballs deployed onto the PiRacer hardware, ran two contributor workshops, and left reproducible documentation so the build pipeline outlived my stay.

## Stack

- **Build & Target**: CMake, C++ / Qt 6, ARM GCC cross-toolchain, Raspberry Pi OS (PiRacer)
- **Containers & Emulation**: Docker, BuildKit, QEMU (user-mode)
- **CI/CD**: GitHub Actions, `actions/cache`
