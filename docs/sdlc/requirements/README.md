# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:stack

Technology stack approved by the product owner; must be designed against exactly, not substituted.

Backend: Django 5.1. Frontend: Svelte 5. Cloud: AWS (only hosting option offered, used purely to deliver a small responsive web app cheaply and reliably at single-user scale -- there is no server data and no accounts). Database: PostgreSQL 16, listed as the approved placeholder but explicitly noted as unused: the product as described stores every note in the browser's local storage on one device, so nothing is written to PostgreSQL unless cross-device sync/backups are added later (explicitly ruled out).

### REQ-SERVICES · approved · source: requirements:stack

Only service used is AWS static/web app hosting to deliver the responsive web app to browsers.

No backend application service, authentication service, or database service is actually exercised: there is no login (NFR-006) and no server-side account or sync. AWS is used solely to serve the app's static/web assets to mobile and desktop browsers. PostgreSQL 16 is an approved-but-idle placeholder; no server database writes occur for this product as scoped.

### REQ-SCOPE · approved · source: requirements:scope

Defines what the lightweight-delivery-scope notes app does and explicitly does not do.

In scope: create a plain-text note; view a note's full text; edit an existing note; delete a note; list all saved notes; text search across note contents; responsive layout for mobile and desktop browsers; short in-app usage guidance; notes stored in the browser on one device (lost if browser data is cleared); plain text only (no rich text, images, attachments, folders or tags); simple text-match search with no advanced filters; no login; free with no payments or billing.
Out of scope -- do not design or build: native iOS/Android app (delivered instead as a responsive web app usable on mobile browsers); cross-device cloud sync and accounts.

### REQ-FUNC-WRITING · approved · source: requirements:functional:Writing notes

Covers creating and editing plain-text notes, including handling of empty content.

- Create a plain-text note: user creates a new note and types content, which is saved so it can be found again; only plain text is kept, markdown symbols/images/attachments are stored as plain text or ignored.
- Skip saving empty notes: if a new note is left with no text, the app does not save it as a stored note.
- Edit an existing note: user opens a saved note, changes its text and confirms, so the updated text shows next time it is viewed; emptying a note is handled consistently with how empty notes are treated, without leaving a broken entry.

### REQ-FUNC-BROWSING · approved · source: requirements:functional:Browsing notes

Covers listing all notes, reading a note's full text, and searching note contents.

- See all saved notes: shows every saved note in a list for overview; when there are no notes, shows an empty state explaining there are none yet and how to create one.
- Read a note's full text: user selects a note from the list and reads its full plain-text content.
- Search notes by text: user types text and sees only notes whose content contains it, as a simple text match with no advanced filters; clearing the search restores the full list; a clear message appears when nothing matches.

### REQ-FUNC-MANAGING · approved · source: requirements:functional:Managing notes

Covers deleting a note with confirmation.

- Delete a note: user deletes a note no longer needed; the app asks for confirmation; confirming removes the note from the list and from the device; cancelling keeps it unchanged.

### REQ-FUNC-DEVICE · approved · source: requirements:functional:Notes on this device

Covers persistence of notes in browser local storage on the single device.

- Keep notes between visits: every create, edit and delete is saved in the browser's local storage on this device, so notes are still present when the user reopens the app in the same browser on the same device.

### REQ-FUNC-USING · approved · source: requirements:functional:Using the app

Covers responsive layout, no sign-in/payment barrier, and in-app usage guidance.

- Responsive layout: adapts to screen size so the app is comfortable on phone or computer, all features usable in both mobile and desktop browsers.
- Use the app without sign-in or payment: user can use every feature directly, with no account creation, sign-in, payment or billing step.
- In-app usage guidance: shows brief in-app help explaining how to create, find and delete notes, and that notes are stored only in this browser on this device and are lost if browser data is cleared.

### NFR-001 · approved · source: requirements:NFR-001

Privacy: notes must stay only on the user's device.

Notes are stored only in the browser's local storage on the user's own device, with no server-side account and no cross-device sync, so note content never leaves the device. Category: privacy.

### NFR-002 · approved · source: requirements:NFR-002

Compatibility: app must work as a responsive web app on both mobile and desktop browsers.

The app runs as a responsive web app usable in both mobile and desktop browsers, with all features remaining usable on each. Category: compatibility.

### NFR-003 · approved · source: requirements:NFR-003

Usability: layout must be comfortable on small screens with no horizontal scrolling or cut-off controls.

On a mobile browser the layout fits the small screen so the user can create, view, edit, delete and search notes without horizontal scrolling or cut-off controls. Target: no horizontal scrolling or cut-off controls on mobile. Category: usability.

### NFR-004 · approved · source: requirements:NFR-004

Usability: first-time users must be able to use every feature immediately.

A first-time user can use every feature straight away with no sign-in, account creation, payment or billing step in the way. Category: usability.

### NFR-005 · approved · source: requirements:NFR-005

Availability (accepted risk): no backup, export or sync means data loss is possible and accepted.

The app keeps notes only in this browser on this device with no backup, export, import or cloud sync; the user accepted that clearing browser data, or switching browser or device, loses the notes, in exchange for a simpler app. Category: availability, explicitly an accepted risk.

### NFR-006 · approved · source: requirements:NFR-006

Security (accepted risk): no login or per-user separation on the shared device.

There is no login, account or multi-user separation, so anyone who opens the app on the device can read and change all notes; this was accepted for a single-user personal tool. Category: security, explicitly an accepted risk.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-08

**Capabilities in scope:** Create a new plain-text note, View a note's full text, Edit an existing note, Delete a note, List of all saved notes, Text search across note contents, Responsive layout for mobile and desktop browsers, Short in-app usage guidance, Notes stored in the browser on this one device (lost if browser data is cleared), Plain text only — no rich text, images, attachments, folders or tags, Simple text match search with no advanced filters, No login — anyone opening the app on the device uses it directly, Free app with no payments or billing

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Django | — |
| cloud | AWS | AWS is the only hosting option offered, and it comfortably serves a small responsive web app to mobile and desktop browsers. Since there's no server data and no accounts, you're using it purely to deliver the app, which AWS does cheaply and reliably at the tiny scale a single-user tool needs. |
| database | PostgreSQL | PostgreSQL is the only database option available, and it's the right placeholder — but note clearly: your product as described stores every note in the browser's local storage on one device, so no server database is actually used. Nothing is written to PostgreSQL unless you later decide you want cross-device sync or backups, which you explicitly ruled out. |
| frontend | Svelte | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Note creation and editing

Lets the single user create plain-text notes and change them later. Notes are plain text only — no rich text/markdown, images, attachments, folders or tags (open assumption, surfaced here). There is no login; anyone opening the app on the device uses it directly.

### US-001: Create a new plain-text note

**Priority:** critical

> As a person using the notes app on this device, I want to create a new plain-text note and type its content, so that I can capture a thought without needing to sign in or set anything up.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I have the app open | I choose to create a new note and type some text into it | a new note is created with the text I entered and it is saved so I can find it again |
| AC-002 | I am creating a new note | I type formatting such as markdown symbols, or try to add an image or attachment | only the plain text is stored and no rich text, image or attachment is applied, because notes are plain text only |
| AC-003 | I start a new note but leave it empty | I leave the note without entering any text | the app does not save an empty note as a stored note |

### US-002: Edit an existing note

**Priority:** high

> As a person using the notes app on this device, I want to open an existing note and change its text, so that I can keep my notes up to date.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a saved note | I open it, change the text and confirm the change | the note shows the updated text the next time I view it |
| AC-005 | I am editing a note | I remove all of its text and confirm | the note either reflects the emptied content or prompts me, consistently with how empty notes are handled, without creating a broken entry |

## EPIC-002: Viewing, listing and searching notes

Lets the user see all saved notes in a list, open one to read its full text, and find notes by typing text. Search is a simple text match across note contents with no advanced filters (open assumption, surfaced here).

### US-003: See a list of all saved notes

**Priority:** critical

> As a person using the notes app on this device, I want to see all of my saved notes in a list, so that I can get an overview and pick the one I want.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have one or more saved notes | I open the app | I see a list showing each saved note so I can tell them apart |
| AC-007 | I have no saved notes yet | I open the app | I see an empty state that tells me there are no notes yet and how to create one |

### US-004: View a note's full text

**Priority:** high

> As a person using the notes app on this device, I want to open a note from the list and read its full text, so that I can read what I saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am looking at the list of notes | I select a note | I see the full plain-text content of that note |

### US-005: Search notes by text

**Priority:** high

> As a person using the notes app on this device, I want to type text and see only the notes that contain it, so that I can quickly find a note among many.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I have several saved notes | I type a word that appears in the content of some notes | the list shows only the notes whose text contains what I typed, as a simple text match with no advanced filters |
| AC-010 | I have typed a search term | I clear the search | the full list of all notes is shown again |
| AC-011 | I search for text that no note contains | the search finds no matches | I see a clear message that no notes match my search |

## EPIC-003: Delete notes

Lets the user remove a note they no longer want.

### US-006: Delete a note

**Priority:** high

> As a person using the notes app on this device, I want to delete a note I no longer need, so that my list stays relevant.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I have a saved note | I choose to delete it and confirm the deletion | the note is removed from the list and is no longer stored on the device |
| AC-013 | I am about to delete a note | the app asks me to confirm and I cancel | the note is kept unchanged |

## EPIC-004: Device-local storage and persistence

Notes persist in browser local storage (e.g. IndexedDB/localStorage) on this single device; there is no server-side account, cross-device sync, or backup/export/import. Clearing browser data loses the notes — the user accepted this trade-off for simplicity (open assumption and decision, surfaced here).

### US-007: Notes persist on this device between visits

**Priority:** critical

> As a person using the notes app on this device, I want my notes to still be there when I return to the app, so that I do not have to retype them each time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I have created notes and closed the app | I reopen the app in the same browser on the same device | my previously saved notes are still present |
| AC-015 | I am using the app | I create, edit or delete a note | the change is stored in the browser's local storage on this device, with no server-side account or cross-device sync |
| AC-016 | I clear the browser data for this app or use a different device or browser | I open the app | my earlier notes are not available there, because notes live only in this browser on this device with no backup, export or sync |

## EPIC-005: Responsive experience and usage guidance

Delivered as a responsive web app (not a native mobile/desktop app) that works in mobile and desktop browsers, with short in-app guidance explaining how the app works. The app is free with no payments or billing, and requires no login (open assumptions, surfaced here).

### US-008: Use the app on mobile and desktop browsers

**Priority:** high

> As a person using the notes app, I want the app to adapt to my screen size, so that I can use it comfortably on a phone or a computer.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I open the app in a mobile browser | the app loads | the layout fits the small screen and I can create, view, edit, delete and search notes without horizontal scrolling or cut-off controls |
| AC-018 | I open the app in a desktop browser | the app loads | the layout uses the larger screen appropriately and all features remain usable |

### US-009: Open the app without logging in or paying

**Priority:** medium

> As a person using the notes app on this device, I want to start using the app immediately with no account and no payment, so that there is nothing between me and taking a note.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I open the app for the first time on this device | the app loads | I can use all features directly with no sign-in, account creation, payment or billing step |

### US-010: See short in-app usage guidance

**Priority:** medium

> As a person using the notes app on this device, I want a short explanation of how the app works, so that I understand how to use it and that my notes stay only on this device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I am using the app | I look for help or guidance | I see brief in-app text explaining how to create, find and delete notes and that notes are stored only in this browser on this device and are lost if browser data is cleared |
<!-- sdlc:auto:end epics -->
