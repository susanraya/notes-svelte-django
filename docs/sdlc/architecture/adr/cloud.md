<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Approved stack and the only hosting option. Used purely to deliver the SPA cheaply and reliably (S3/CloudFront) at single-user scale, with Django on Elastic Beanstalk.

## Consequences

No server-side note storage means most cloud capabilities go unused; the footprint is deliberately minimal.
<!-- sdlc:auto:end adr -->