# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Lets the single user create plain-text notes and change them later.

Notes are plain text only -- no rich text/markdown, images, attachments, folders or tags (open assumption, surfaced here). There is no login; anyone opening the app on the device uses it directly.

**Related:** US-001, US-002

### EPIC-002 · approved · source: planning:EPIC-002

Lets the user see all saved notes in a list, open one to read its full text, and find notes by typing text.

Search is a simple text match across note contents with no advanced filters (open assumption, surfaced here).

**Related:** US-003, US-004, US-005

### EPIC-003 · approved · source: planning:EPIC-003

Lets the user remove a note they no longer want.

**Related:** US-006

### EPIC-004 · approved · source: planning:EPIC-004

Notes persist in browser local storage on this single device; there is no server-side account, cross-device sync, or backup/export/import.

Clearing browser data loses the notes -- the user accepted this trade-off for simplicity (open assumption and decision, surfaced here).

**Related:** US-007

### EPIC-005 · approved · source: planning:EPIC-005

Delivered as a responsive web app (not native) that works in mobile and desktop browsers, with short in-app guidance.

The app is free with no payments or billing, and requires no login (open assumptions, surfaced here).

**Related:** US-008, US-009, US-010
<!-- sdlc:auto:end narrative -->
