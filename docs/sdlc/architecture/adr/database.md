<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- SQLite
- MySQL

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack and the right placeholder. All notes live in the browser's local storage, so PostgreSQL holds no note data unless cross-device sync or backup is later added — both explicitly out of scope.

## Consequences

Provisioning a database that stores nothing adds cost and ops overhead; it is retained only to honour the approved stack and keep a future sync path open.
<!-- sdlc:auto:end adr -->