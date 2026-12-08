# Data Model

<!-- sdlc:auto:start entities -->
### note

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid (client-generated) | True | — | False |
| content | text (plain text only) | False | — | False |
| created_at | timestamp (ISO string) | False | — | False |
| updated_at | timestamp (ISO string) | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
_No relationships recorded._
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  note {
    uuid__client_generated_ id PK
    text__plain_text_only_ content
    timestamp__ISO_string_ created_at
    timestamp__ISO_string_ updated_at
  }
```
<!-- sdlc:auto:end er-diagram -->
