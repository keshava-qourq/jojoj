<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- GCP
- Azure

## Decision Outcome

Chosen option: AWS, because Hosts the SPA (S3/CloudFront), API, the daily scheduled worker, PostgreSQL (RDS) and Redis (ElastiCache) in one low-cost account, with room for email and backups.

## Consequences

Single-vendor lock-in, acceptable for a one-branch tool that benefits from keeping everything in one account.
<!-- sdlc:auto:end adr -->