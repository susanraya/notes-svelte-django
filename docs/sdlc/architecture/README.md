# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-STACK · approved · source: architecture:technology_decisions

Approved technology stack: Svelte 5 frontend, Django 5.1 backend, PostgreSQL 16 database (placeholder), AWS cloud hosting.

Decisions (v1, approved):
- Frontend: Svelte 5 (alternatives considered: React, Vue). Chosen because it compiles to small, fast bundles suited to a tiny single-user responsive app, and its reactivity drives the note list, search filtering, and local-storage persistence entirely client-side.
- Backend: Django 5.1 (alternatives considered: Express, FastAPI). In this design Django only delivers the app and exposes a health endpoint, since no note data is processed server-side (NFR-001).
- Database: PostgreSQL 16 (alternatives considered: SQLite, MySQL). Approved as the placeholder database; holds no note data since all notes live in browser local storage, unless cross-device sync/backup is later added (explicitly out of scope).
- Cloud: AWS (alternatives considered: Azure, GCP). Used to deliver the SPA cheaply and reliably (S3/CloudFront) at single-user scale, with Django on Elastic Beanstalk.

### ARCH-COMP-WEBAPP · approved · source: architecture:web_app

Notes Web App (SPA), built in Svelte 5, is the responsive single-page app handling all note capabilities entirely client-side.

Handles create, view, edit, delete, list, and simple text-match search of notes, plus the empty state and in-app usage guidance. Reads and writes notes exclusively to browser local storage on the device being used; no server round-trip for note operations.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, US-009, US-010

### ARCH-COMP-STORAGE · approved · source: architecture:browser_storage

Browser Local Storage (IndexedDB/localStorage via the Web Storage API) is the device-local persistence layer holding all notes.

Notes persist between visits in the same browser on the same device only. There is no server, no sync, and no backup. Clearing browser data loses the notes -- this is an accepted risk per NFR-005.

**Related:** NFR-005

### ARCH-COMP-BACKEND · approved · source: architecture:backend

App Delivery Backend (Django 5.1) is a minimal service whose only job is delivering the built SPA/app shell and exposing a health endpoint.

Stores and processes no note data, because notes never leave the device (NFR-001). No note-related business logic or persistence occurs on this service.

**Related:** NFR-001

### ARCH-COMP-DB · approved · source: architecture:database

PostgreSQL 16 is provisioned as the approved placeholder relational database.

No note content is written to this database in the current scope. It exists only as the approved data layer and would become the home for notes only if cross-device sync or backup were added in the future -- both explicitly out of scope for this project.

### ARCH-PATH-CREATE · approved · source: architecture:critical_paths

Critical path for creating and persisting a note on-device.

User types a new note and it is saved to browser local storage. Empty notes are not persisted, per acceptance criterion AC-003.

**Related:** AC-003, ARCH-COMP-WEBAPP, ARCH-COMP-STORAGE

### ARCH-PATH-SEARCH · approved · source: architecture:critical_paths

Critical path for searching notes by simple text match.

User types a search term and the note list filters to notes whose content contains it (AC-009). Clearing the search term restores the full list (AC-010). If no notes match, a no-match message is shown (AC-011).

**Related:** AC-009, AC-010, AC-011, ARCH-COMP-WEBAPP

### ARCH-PATH-DELETE · approved · source: architecture:critical_paths

Critical path for deleting a note with confirmation.

User initiates deletion of a note and confirms; the note is removed from both the displayed list and browser local storage (AC-012). If the user cancels the confirmation, the note is kept (AC-013).

**Related:** AC-012, AC-013, ARCH-COMP-WEBAPP, ARCH-COMP-STORAGE

### ARCH-ENTITY-NOTE · approved · source: architecture:entities

Single data entity: note, with fields for identity, content, and timestamps.

note entity fields: id, content, created_at, updated_at. This is the only entity in the system; it is persisted entirely in browser local storage, not in PostgreSQL.

**Related:** ARCH-COMP-STORAGE

### ARCH-ENDPOINTS · approved · source: architecture:endpoints

Two Django-served HTTP endpoints: a health check and the SPA app shell.

GET /healthz -- liveness/health check for the Django delivery service; returns a simple status payload and touches no note data. GET / -- serves the built Svelte SPA app shell to the browser; all note features (create, view, edit, delete, search) run client-side after the app loads.

**Related:** ARCH-COMP-BACKEND

### ARCH-DEPLOY · approved · source: architecture:deployment_nodes

Two-origin AWS deployment: static SPA hosting separate from the Django delivery backend, plus a placeholder RDS database.

Deployment nodes:
- SPA Static Host: AWS S3 + CloudFront (static website + CDN) serving the static files from the Svelte 5 build.
- App Delivery Backend: AWS Elastic Beanstalk running Django 5.1 via gunicorn on Python 3.12.
- PostgreSQL (placeholder): AWS RDS for PostgreSQL 16.
The SPA is hosted on one AWS origin and the Django service on another, per the platform's two-origin deployment model.

**Related:** ARCH-COMP-WEBAPP, ARCH-COMP-BACKEND, ARCH-COMP-DB
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web_app | Notes Web App (SPA) | Svelte 5 | Responsive single-page app that handles all note capabilities entirely in the browser: create, view, edit, delete, list, and simple text-match search, plus the empty state and in-app usage guidance. Reads and writes notes to browser local storage on this device only. | browser_storage, backend |
| browser_storage | Browser Local Storage | Browser IndexedDB / localStorage (Web Storage API) | Device-local persistence layer in the browser (IndexedDB/localStorage) that holds all notes so they survive between visits in the same browser. No server, no sync, no backup — clearing browser data loses the notes (accepted risk per NFR-005). | — |
| backend | App Delivery Backend | Django 5.1 | Minimal Django service whose only job is to deliver the built SPA/app shell to browsers and expose a health endpoint. It stores and processes no note data because notes never leave the device (NFR-001). | database |
| database | PostgreSQL (placeholder) | PostgreSQL 16 | Approved placeholder relational database. No note content is written here in the current scope; it exists only as the approved data layer and would be the home for notes if cross-device sync or backup were ever added (both out of scope). | — |

```mermaid
graph TD
  c_web_app["Notes Web App (SPA)"]
  c_browser_storage["Browser Local Storage"]
  c_backend["App Delivery Backend"]
  c_database["PostgreSQL (placeholder)"]
  c_web_app --> c_browser_storage
  c_web_app --> c_backend
  c_backend --> c_database
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create and persist a note (device-local)

User types a new note and it is saved to browser local storage. Empty notes are not persisted (AC-003).

- **Components:** web_app, browser_storage
- **Modules:** routes/+page.svelte, lib/stores/notes.ts, lib/storage/noteRepository.ts
- **Key functions:** createNote(text), isBlank(text), saveNote(note), loadNotes()

```mermaid
sequenceDiagram
  participant U as User
  participant V as Svelte View
  participant S as Notes Store
  participant R as Note Repository
  participant B as Browser Storage
  U->>V: Type note text and confirm
  V->>S: createNote(text)
  S->>S: isBlank(text) check
  alt text is empty
    S-->>V: discard - no save
  else text present
    S->>R: saveNote(note)
    R->>B: put(note) in IndexedDB
    B-->>R: ok
    R-->>S: saved
    S-->>V: update list
  end
```

### Search notes by simple text match

User types a term and the list filters to notes whose content contains it; clearing restores all; no-match shows a message (AC-009/010/011).

- **Components:** web_app, browser_storage
- **Modules:** routes/+page.svelte, lib/search/filterNotes.ts, lib/stores/notes.ts
- **Key functions:** filterNotes(notes, term), onSearchInput(term), clearSearch()

```mermaid
sequenceDiagram
  participant U as User
  participant V as Svelte View
  participant S as Notes Store
  U->>V: Type search term
  V->>S: onSearchInput(term)
  S->>S: filterNotes(notes, term) case-insensitive contains
  alt matches found
    S-->>V: show filtered list
  else no matches
    S-->>V: show no-notes-match message
  end
  U->>V: Clear search
  V->>S: clearSearch()
  S-->>V: show full list
```

### Delete a note with confirmation

User deletes a note, confirms, and it is removed from the list and from local storage; cancelling keeps it (AC-012/013).

- **Components:** web_app, browser_storage
- **Modules:** lib/components/NoteItem.svelte, lib/components/ConfirmDialog.svelte, lib/storage/noteRepository.ts
- **Key functions:** requestDelete(id), confirmDelete(id), deleteNote(id)

```mermaid
sequenceDiagram
  participant U as User
  participant V as Svelte View
  participant R as Note Repository
  participant B as Browser Storage
  U->>V: Choose delete
  V->>U: Ask to confirm
  alt user confirms
    U->>V: Confirm
    V->>R: deleteNote(id)
    R->>B: delete(id)
    B-->>R: ok
    R-->>V: removed from list
  else user cancels
    U->>V: Cancel
    V-->>V: keep note unchanged
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Static Host | AWS S3 + CloudFront (static website + CDN) | Static files (Svelte 5 build) | CDN edge, effectively unlimited for a single-user tool | dev |
| App Delivery Backend | AWS Elastic Beanstalk (Django 5.1 via gunicorn) | Python 3.12 / Django 5.1 | Single small instance; no load given no server traffic | dev |
| PostgreSQL (placeholder) | AWS RDS for PostgreSQL 16 | PostgreSQL 16 | Smallest instance; idle — holds no note data in current scope | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Static Host | App Delivery Backend | HTTPS (health check / optional app shell delivery only) |
| App Delivery Backend | PostgreSQL (placeholder) | TLS (unused in current scope) |

```mermaid
graph LR
  n_SPA_Static_Host["SPA Static Host<br/>AWS S3 + CloudFront (static website + CDN)"]
  n_App_Delivery_Backend["App Delivery Backend<br/>AWS Elastic Beanstalk (Django 5.1 via gunicorn)"]
  n_PostgreSQL__placeholder_["PostgreSQL (placeholder)<br/>AWS RDS for PostgreSQL 16"]
  n_SPA_Static_Host -->|"HTTPS (health check / optional app shell delivery only)"| n_App_Delivery_Backend
  n_App_Delivery_Backend -->|"TLS (unused in current scope)"| n_PostgreSQL__placeholder_
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Svelte 5 | [ADR-0001](adr/frontend.md) |
| Backend | Django 5.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
