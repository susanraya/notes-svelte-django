<!-- sdlc:auto:start adr -->
# ADR-0002: Use Django 5.1 for Backend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Django 5.1
- Express
- FastAPI

## Decision Outcome

Chosen option: Django 5.1, because Approved stack. In this design Django serves only to deliver the app and expose a health endpoint, since no note data is processed server-side (NFR-001).

## Consequences

Django is heavier than needed for a delivery-only role; its ORM/admin/migrations are effectively unused in current scope.
<!-- sdlc:auto:end adr -->