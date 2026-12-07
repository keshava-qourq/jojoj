<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Holds members, books with total/available copies, loans with due dates and fines, enforces relationships and copy-count consistency, and its built-in full-text search covers title/author/ISBN at this scale with no extra search service.

## Consequences

Requires a managed instance to operate, but is reliable and well-matched to the structured, relational data here.
<!-- sdlc:auto:end adr -->