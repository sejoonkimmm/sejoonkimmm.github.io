---
title: "ft_transcendence (42 Wolfsburg)"
date: "2024"
description: "Hardened Docker Compose platform for real-time multiplayer Pong & chat — featuring Nginx + ModSecurity WAF, internal mkcert TLS CA, HashiCorp Vault secrets, ELK logging, and Prometheus/Grafana observability."
tags: ["Docker", "Nginx", "Vault", "ELK", "Prometheus", "Security"]
readTime: "3 min read"
---

Final capstone project of the 42 common core: a containerized real-time multiplayer Pong and chat web application. I served as **DevOps & Team Lead** ([github.com/sejoonkimmm/ft_transcendence](https://github.com/sejoonkimmm/ft_transcendence)).

![ft_transcendence Hardened Architecture](/images/architecture/transcendence-architecture.png)

## Infrastructure & Security Ownership

- **End-to-end internal TLS (`mkcert`)**: Issued internal TLS certificates covering `nginx`, `django_node_app`, `hashicorp_vault`, `prometheus`, `grafana`, and `alertmanager` so service-to-service traffic inside `app_network` stayed encrypted.
- **HashiCorp Vault secrets (`IPC_LOCK`, `:8200`)**: Managed runtime secret delivery into the Django/Node backend over HTTPS instead of shipping static credentials.
- **Nginx + ModSecurity (OWASP CRS)**: Terminated HTTPS `:443`, handled WebSocket `Upgrade` routing for live Pong and chat rooms, and layered WAF protection in front of the application.
- **Full observability & logging**: Built a centralized **ELK pipeline** (Logstash → Elasticsearch `:9200` → Kibana `:5601`) ingesting Nginx and Django logs alongside **Prometheus + Node Exporter + Grafana** dashboards.
