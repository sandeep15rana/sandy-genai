% Step 08: Deploy & Observability

# Step 08: Deploy & Observability

## Goals
- Containerized deployment with basic monitoring and logs.

## Tasks
- Docker: images for web and api; Nginx/Traefik TLS termination.
- Infra: Postgres (managed or HA), Redis primary+replica, MinIO/S3.
- Observability: OpenTelemetry traces, Prometheus/Grafana metrics, Sentry (web+api), Loki logs.

## Acceptance Criteria
- Staging environment accepts traffic via HTTPS; dashboards show request rates, errors, and latency.
