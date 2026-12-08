import { beforeEach, describe, expect, it } from "vitest";

import { createNote, deleteNote, loadNotes, updateNote } from "./notesStorage";

beforeEach(() => {
  window.localStorage.clear();
});

describe("notesStorage (US-007)", () => {
  it("[AC-014] notes created before the app closes are still there when it reopens in the same browser", () => {
    createNote("Pick up the dry cleaning");
    createNote("Call the plumber");

    // "Reopening the app" is just reading storage again from scratch: nothing here
    // keeps state in memory between the two reads.
    const afterReopen = loadNotes();

    expect(afterReopen).toHaveLength(2);
    expect(afterReopen.map((n) => n.content)).toEqual(
      expect.arrayContaining(["Pick up the dry cleaning", "Call the plumber"]),
    );
  });

  it("[AC-014] an edited note keeps its edit across a later reopen", () => {
    const note = createNote("first draft")!;
    updateNote(note.id, "final version");

    const afterReopen = loadNotes();

    expect(afterReopen).toHaveLength(1);
    expect(afterReopen[0].content).toBe("final version");
  });

  it("[AC-014] a deleted note does not come back on a later reopen", () => {
    const note = createNote("temporary note")!;
    deleteNote(note.id);

    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-012] a confirmed deletion removes the note from local storage for good", () => {
    const note = createNote("will be deleted")!;

    deleteNote(note.id);

    expect(loadNotes()).toHaveLength(0);
    const raw = JSON.parse(window.localStorage.getItem("notes") as string);
    expect(raw).toHaveLength(0);
  });

  it("[AC-013] storage is untouched when a deletion is cancelled before it happens", () => {
    const note = createNote("kept note")!;

    // Cancelling means deleteNote is simply never called for this note.
    expect(loadNotes()).toEqual([note]);
  });

  it("[AC-015] creating a note writes it into this browser's local storage, under this app's own key", () => {
    const note = createNote("Buy stamps")!;

    const raw = window.localStorage.getItem("notes");
    expect(raw).not.toBeNull();
    const stored = JSON.parse(raw as string);
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(note.id);
    expect(stored[0].content).toBe("Buy stamps");
  });

  it("[AC-015] editing and deleting a note both update local storage directly, with nothing else involved", () => {
    const note = createNote("original")!;
    updateNote(note.id, "changed");
    let raw = JSON.parse(window.localStorage.getItem("notes") as string);
    expect(raw[0].content).toBe("changed");

    deleteNote(note.id);
    raw = JSON.parse(window.localStorage.getItem("notes") as string);
    expect(raw).toHaveLength(0);
  });

  it("[AC-016] clearing this browser's storage leaves no earlier notes available", () => {
    createNote("a note before clearing");
    expect(loadNotes()).toHaveLength(1);

    // Clearing browser data for the app: nothing survives it, there is no backup to
    // restore from.
    window.localStorage.clear();

    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-016] a browser with no prior local storage for this app (a different device or browser) starts with no notes", () => {
    // No setup: this is what a different device/browser looks like, it never wrote
    // to this storage key.
    expect(loadNotes()).toHaveLength(0);
  });
});
