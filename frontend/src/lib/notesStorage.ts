// This device's note store (US-007).
//
// Notes live only in this browser's local storage: there is no server endpoint for
// this story and no cross-device sync (AC-015, NFR-001). What is saved here is what
// comes back the next time the app opens in the same browser on the same device
// (AC-014); clear that storage, or open a different browser or device, and it is
// simply not there (AC-016, NFR-005).
//
// The actual read/write logic already lives in ./notes (built for note creation and
// the notes list); this module is the storage-facing name this story's screens wire
// to, re-exporting the same localStorage-backed implementation rather than keeping a
// second copy of it.
export type { Note } from "./notes";
export {
  createNote,
  deleteNote,
  loadNotes,
  searchNotes,
  stripFormatting,
  updateNote,
} from "./notes";
