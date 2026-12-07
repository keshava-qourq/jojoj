# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Host | S3 + CloudFront (static SPA origin) | Static React 19 build | CDN-cached, single branch load | dev |
| API Service | AWS App Runner (FastAPI) | Python 3.12 / FastAPI 0.115 | 1 instance (hundreds of users) | dev |
| Reminder Worker | AWS App Runner / ECS task (Celery worker + beat) | Python 3.12 / Celery | 1 instance | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance | dev |
| Redis | Amazon ElastiCache for Redis (redis:7-alpine compatible) | Redis 7 | Single node | dev |
| SendGrid | SendGrid (external SaaS) | Transactional email API | Managed | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_Host["SPA Host<br/>S3 + CloudFront (static SPA origin)"]
  n_API_Service["API Service<br/>AWS App Runner (FastAPI)"]
  n_Reminder_Worker["Reminder Worker<br/>AWS App Runner / ECS task (Celery worker + beat)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_Redis["Redis<br/>Amazon ElastiCache for Redis (redis:7-alpine compatible)"]
  n_SendGrid["SendGrid<br/>SendGrid (external SaaS)"]
  n_SPA_Host -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TCP/TLS"| n_PostgreSQL
  n_API_Service -->|"TCP"| n_Redis
  n_API_Service -->|"HTTPS"| n_SendGrid
  n_Reminder_Worker -->|"TCP/TLS"| n_PostgreSQL
  n_Reminder_Worker -->|"TCP"| n_Redis
  n_Reminder_Worker -->|"HTTPS"| n_SendGrid
```
<!-- sdlc:auto:end topology -->
