import { beforeEach, describe, expect, it } from "vitest";

import {
  createNote,
  deleteNote,
  loadNotes,
  searchNotes,
  stripFormatting,
  updateNote,
} from "./notes";

beforeEach(() => {
  window.localStorage.clear();
});

describe("notes storage", () => {
  it("[AC-001] creates a new note with the text entered and saves it so it can be found again", () => {
    const note = createNote("Buy oat milk");
    expect(note).not.toBeNull();
    expect(note?.content).toBe("Buy oat milk");
    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(note?.id);
    expect(stored[0].content).toBe("Buy oat milk");
  });

  it("[AC-001] keeps notes across separate reads of storage, newest first", () => {
    createNote("first note");
    createNote("second note");
    const stored = loadNotes();
    expect(stored).toHaveLength(2);
    expect(stored[0].content).toBe("second note");
    expect(stored[1].content).toBe("first note");
  });

  it("[AC-002] strips markdown image syntax so only the plain text remains", () => {
    const plain = stripFormatting("Shopping list\n![receipt](photo.png)\nmilk, eggs");
    expect(plain).not.toContain("![receipt]");
    expect(plain).toContain("Shopping list");
    expect(plain).toContain("milk, eggs");
  });

  it("[AC-002] strips rich-text markup and embedded attachment/image data", () => {
    const plain = stripFormatting(
      "<b>bold plan</b> data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA",
    );
    expect(plain).not.toContain("<b>");
    expect(plain).not.toContain("data:image/png;base64");
    expect(plain).toContain("bold plan");
  });

  it("[AC-002] keeps markdown symbols typed by the user as literal plain text", () => {
    const note = createNote("# Not a heading\n**not bold** just text");
    expect(note?.content).toBe("# Not a heading\n**not bold** just text");
  });

  it("[AC-003] does not save a note left empty", () => {
    expect(createNote("")).toBeNull();
    expect(createNote("   \n  ")).toBeNull();
    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-003] does not save a note that becomes empty once formatting-only content is stripped", () => {
    expect(createNote("![only an image](photo.png)")).toBeNull();
    expect(loadNotes()).toHaveLength(0);
  });

  it("updates an existing note's text and refuses to blank it out", () => {
    const note = createNote("original text")!;
    const updated = updateNote(note.id, "edited text");
    expect(updated?.content).toBe("edited text");
    expect(loadNotes()[0].content).toBe("edited text");

    const blanked = updateNote(note.id, "   ");
    expect(blanked).toBeNull();
    expect(loadNotes()[0].content).toBe("edited text");
  });

  it("[AC-012] deletes a note from storage so it is no longer kept on the device", () => {
    const note = createNote("to be removed")!;
    deleteNote(note.id);
    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-012] removes only the deleted note, leaving the others as they were", () => {
    const kept = createNote("keep this one")!;
    const removed = createNote("remove this one")!;

    deleteNote(removed.id);

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(kept.id);
    expect(stored[0].content).toBe("keep this one");
  });

  it("[AC-013] leaves every note untouched when no deletion is made", () => {
    const note = createNote("unchanged note")!;

    // "Cancel" at the storage level is simply never calling deleteNote: the note's
    // content and timestamps are exactly as they were saved.
    const stored = loadNotes();

    expect(stored).toHaveLength(1);
    expect(stored[0]).toEqual(note);
  });

  it("[AC-009] returns only the notes whose text contains the typed word, as a simple match", () => {
    const all = [
      createNote("Dentist moved to Thursday 15:30")!,
      createNote("Pick up train tickets at the station")!,
      createNote("Car tyres need checking before the trip")!,
    ];

    const matches = searchNotes(all, "train");

    expect(matches).toHaveLength(1);
    expect(matches[0].content).toBe("Pick up train tickets at the station");
  });

  it("[AC-009] matches are case-insensitive and look anywhere in the content, not just the start", () => {
    const all = [createNote("Deposit due at the end of month")!, createNote("Walk the dog")!];

    const matches = searchNotes(all, "DEPOSIT");

    expect(matches).toHaveLength(1);
    expect(matches[0].content).toBe("Deposit due at the end of month");
  });

  it("[AC-010] returns the full list again once the search term is cleared", () => {
    const all = [createNote("first note")!, createNote("second note")!];

    expect(searchNotes(all, "first")).toHaveLength(1);
    expect(searchNotes(all, "")).toHaveLength(2);
    expect(searchNotes(all, "   ")).toHaveLength(2);
  });

  it("[AC-011] returns no notes when nothing contains the typed text", () => {
    const all = [createNote("Dentist appointment")!, createNote("Grocery list")!];

    expect(searchNotes(all, "spaceship")).toHaveLength(0);
  });
});
