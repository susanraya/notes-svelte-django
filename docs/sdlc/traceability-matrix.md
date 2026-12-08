# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Create a new plain-text note | US-001 | 1 | browser_storage, note, web_app | backend/app/urls.py, backend/tests/integration/test_us001_note_creation.py, frontend/playwright.config.ts, frontend/src/api/openapi.json, frontend/src/api/schema.ts +20 more | c1140ce | delivered | succeeded | 0 | No tests | 0/3 tested · 0/3 passing | 1c960227e050 |
| US-002 | EPIC-001 | Edit an existing note | US-002 | 2 | browser_storage, note, web_app | backend/tests/integration/test_us002_edit_note.py, frontend/src/screens/Note.test.ts | 098e0b0 | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 1c960227e050 |
| US-003 | EPIC-002 | See a list of all saved notes | US-003 | 1 | browser_storage, note, web_app | backend/tests/integration/test_us003_notes_list.py, frontend/src/screens/Notes.test.ts | e32adda | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 1c960227e050 |
| US-004 | EPIC-002 | View a note's full text | US-004 | 2 | browser_storage, note, web_app | backend/tests/integration/test_us004_view_note_full_text.py, frontend/src/App.svelte, frontend/src/screens/Note.svelte, frontend/src/screens/Note.test.ts, frontend/src/screens/Notes.svelte | 8a6bd71 | delivered | succeeded | 0 | No tests | 0/1 tested · 0/1 passing | 1c960227e050 |
| US-005 | EPIC-002 | Search notes by text | US-005 | 2 | browser_storage, note, web_app | backend/tests/integration/test_us005_search_notes.py, frontend/src/lib/notes.test.ts, frontend/src/lib/notes.ts, frontend/src/lib/notesStorage.ts, frontend/src/screens/Notes.svelte +1 more | 0b3d893 | delivered | succeeded | 0 | No tests | 0/3 tested · 0/3 passing | 1c960227e050 |
| US-006 | EPIC-003 | Delete a note | US-006 | 2 | browser_storage, note, web_app | backend/tests/integration/test_us006_delete_note.py, frontend/src/lib/notes.test.ts, frontend/src/lib/notesStorage.test.ts, frontend/src/screens/Note.test.ts | 24e3542 | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 1c960227e050 |
| US-007 | EPIC-004 | Notes persist on this device between visits | US-007 | 1 | browser_storage, note, web_app | backend/tests/integration/test_us007_local_persistence.py, frontend/src/lib/notesStorage.test.ts, frontend/src/lib/notesStorage.ts, frontend/src/screens/Note.svelte, frontend/src/screens/Notes.svelte | af8e8f5 | delivered | succeeded | 0 | No tests | 0/3 tested · 0/3 passing | 1c960227e050 |
| US-008 | EPIC-005 | Use the app on mobile and desktop browsers | US-008 | 1 | web_app | backend/tests/integration/test_us008_responsive_layout.py, frontend/src/App.svelte, frontend/src/App.test.ts, frontend/src/index.css | ca33cbe | delivered | succeeded | 0 | No tests | 0/2 tested · 0/2 passing | 1c960227e050 |
| US-009 | EPIC-005 | Open the app without logging in or paying | US-009 | 1 | GET /, backend, web_app | backend/app/api/api.py, backend/app/app_shell.html, backend/app/urls.py, backend/tests/integration/test_app_shell_access.py, backend/tests/unit/test_spa_shell.py +3 more | 66c6aae | delivered | succeeded | 0 | No tests | 0/1 tested · 0/1 passing | 1c960227e050 |
| US-010 | EPIC-005 | See short in-app usage guidance | US-010 | 2 | web_app | backend/tests/integration/test_us010_usage_guidance.py, frontend/src/screens/Help.test.ts | c64b9cc | delivered | succeeded | 0 | No tests | 0/1 tested · 0/1 passing | 1c960227e050 |
<!-- sdlc:auto:end matrix -->
