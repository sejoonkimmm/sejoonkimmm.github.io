---
title: "ft_transcendence (42 Wolfsburg)"
date: "2024"
description: "42 Wolfsburg capstone web application featuring real-time multiplayer Pong, WebSocket chat, and 42 OAuth — owning Docker Compose containerization, Nginx TLS/WS routing, and team delivery."
tags: ["Docker", "Nginx", "WebSockets", "PostgreSQL", "DevOps"]
readTime: "3 min read"
---

Final capstone project of the 42 common core: a containerized real-time multiplayer Pong and chat web application. I served as **DevOps & Team Lead**.

![ft_transcendence Containerized Architecture](/images/architecture/transcendence-architecture.png)

## My Ownership

- **Single-command reproducible stack**: Packaged the Nginx reverse proxy, frontend SPA, backend API/WebSocket server, and PostgreSQL database into an isolated Docker Compose stack with healthchecks and clean environment separation.
- **TLS & WebSocket proxying**: Configured Nginx TLS termination and `Upgrade / Connection` WebSocket routing so live game loops and chat rooms stayed stable behind a single entrypoint.
- **Team workflow & CI**: Coordinated repository branching, PR checks, and container build verification so frontend and backend teammates worked against identical local environments.
