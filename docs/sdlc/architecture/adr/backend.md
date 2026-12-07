<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Django REST Framework
- Flask

## Decision Outcome

Chosen option: FastAPI 0.115, because Hosts the borrow/return rules, fine accrual, role-based access and the API that issues and revokes opaque session tokens; integrates cleanly with the Celery reminder worker.

## Consequences

Fewer batteries-included admin features than Django, but lighter and a better fit for this small rules-driven service.
<!-- sdlc:auto:end adr -->