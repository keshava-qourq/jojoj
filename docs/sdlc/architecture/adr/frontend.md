<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because Builds the single responsive SPA for search/borrow/dashboard on phone and desktop, storing the opaque session token and sending it as a Bearer header; served as a static build from its own origin.

## Consequences

A SPA needs a build/deploy pipeline and client-side routing, but gives the snappy, no-reload search-and-borrow flows the stories call for.
<!-- sdlc:auto:end adr -->