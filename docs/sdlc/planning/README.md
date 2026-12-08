# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Lets the single device user create plain-text notes and edit them later, with no login or setup required.

Goal: plain-text-only note creation and editing (no rich text, markdown, images, attachments, folders or tags — noted as an open assumption). Stories: US-001 (create note), US-002 (edit note).

**Related:** US-001, US-002

### EPIC-002 · approved · source: planning:EPIC-002

Lets the user see all saved notes in a list, open one to read its full text, and find notes via simple text search.

Goal: viewing, listing and searching notes. Search is a simple text match across note contents with no advanced filters (open assumption). Stories: US-003 (list all notes), US-004 (view full note text), US-005 (search notes by text).

**Related:** US-003, US-004, US-005

### EPIC-003 · approved · source: planning:EPIC-003

Lets the user remove a note they no longer want.

Goal: delete notes the user no longer needs, with confirmation before removal. Story: US-006 (delete a note).

**Related:** US-006

### EPIC-004 · approved · source: planning:EPIC-004

Notes persist in browser local storage on the single device, with no server account, cross-device sync, or backup/export/import.

Goal: device-local storage and persistence. Clearing browser data loses the notes — called out as an accepted trade-off decision for simplicity (open assumption and decision). Story: US-007 (notes persist between visits).

**Related:** US-007

### EPIC-005 · approved · source: planning:EPIC-005

Delivered as a responsive web app usable on mobile and desktop browsers, free, with no login, plus short in-app usage guidance.

Goal: responsive experience and usage guidance. The app is free with no payments/billing and requires no login (open assumptions). Stories: US-008 (mobile/desktop responsive use), US-009 (no login/payment), US-010 (short in-app usage guidance).

**Related:** US-008, US-009, US-010

### SPRINT-1 · approved · source: planning:plan v1:Sprint 1

Sprint 1 goal: local-storage persistence, note creation, notes list, and a responsive app shell with no login/payment barrier. Capacity 20 points.

Plan lists all backlog items flatly after both sprint headers without explicit per-item sprint tags; the items below are inferred from this sprint's goal wording, not stated verbatim as a Sprint 1 assignment in the input. Inferred items: EPIC-001 (epic, unassigned role), US-001 Create a new plain-text note (3 pts, frontend-agent), EPIC-002 (epic, unassigned role), US-003 See a list of all saved notes (3 pts, frontend-agent), EPIC-004 (epic, unassigned role), US-007 Notes persist on this device between visits (5 pts, frontend-agent), EPIC-005 (epic, unassigned role), US-008 Use the app on mobile and desktop browsers (5 pts, frontend-agent), US-009 Open the app without logging in or paying (1 pt, frontend-agent). Inferred total: 17 of 20 points capacity.

**Related:** EPIC-001, EPIC-002, EPIC-004, EPIC-005, US-001, US-003, US-007, US-008, US-009

### SPRINT-2 · approved · source: planning:plan v1:Sprint 2

Sprint 2 goal: view, edit, search and delete notes, plus short in-app usage guidance. Capacity 20 points.

As with Sprint 1, item-to-sprint assignment is inferred from this sprint's goal wording since the input's item list is flat and not explicitly tagged per sprint. Inferred items: US-002 Edit an existing note (3 pts, frontend-agent), US-004 View a note's full text (2 pts, frontend-agent), US-005 Search notes by text (3 pts, frontend-agent), EPIC-003 (epic, unassigned role), US-006 Delete a note (3 pts, frontend-agent), US-010 See short in-app usage guidance (2 pts, frontend-agent). Inferred total: 13 of 20 points capacity.

**Related:** EPIC-001, EPIC-002, EPIC-003, EPIC-005, US-002, US-004, US-005, US-006, US-010
<!-- sdlc:auto:end narrative -->
