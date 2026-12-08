<!-- sdlc:auto:start adr -->
# ADR-0001: Use Svelte 5 for Frontend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Svelte 5
- React
- Vue

## Decision Outcome

Chosen option: Svelte 5, because Approved stack. Svelte 5 compiles to small, fast bundles ideal for a tiny single-user responsive app, and its reactivity cleanly drives the note list, search filtering and local-storage persistence entirely client-side.

## Consequences

All logic and persistence live in the browser, so robustness depends on browser storage limits and the user not clearing site data (accepted per NFR-005).
<!-- sdlc:auto:end adr -->