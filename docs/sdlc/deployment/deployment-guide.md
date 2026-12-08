# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Host | AWS S3 + CloudFront (static website + CDN) | Static files (Svelte 5 build) | CDN edge, effectively unlimited for a single-user tool | dev |
| App Delivery Backend | AWS Elastic Beanstalk (Django 5.1 via gunicorn) | Python 3.12 / Django 5.1 | Single small instance; no load given no server traffic | dev |
| PostgreSQL (placeholder) | AWS RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; idle — holds no note data in current scope | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://pe12085aee85e.dshared.amplifyapp.local

**Backend URL:** https://e12085aee85e.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_e12085aee85e

**Version:** 1c960227e050

**Commit:** `1c96022`

**Finished:** 2026-12-08
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_Static_Host["SPA Static Host<br/>AWS S3 + CloudFront (static website + CDN)"]
  n_App_Delivery_Backend["App Delivery Backend<br/>AWS Elastic Beanstalk (Django 5.1 via gunicorn)"]
  n_PostgreSQL__placeholder_["PostgreSQL (placeholder)<br/>AWS RDS for PostgreSQL 16"]
  n_SPA_Static_Host -->|"HTTPS (health check / optional app shell delivery only)"| n_App_Delivery_Backend
  n_App_Delivery_Backend -->|"TLS (unused in current scope)"| n_PostgreSQL__placeholder_
```
<!-- sdlc:auto:end topology -->
