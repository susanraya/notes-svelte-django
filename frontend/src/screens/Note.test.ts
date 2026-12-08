import { render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createNote, loadNotes } from "@/lib/notes";
import { go } from "@/lib/router.svelte";

import Note from "./Note.svelte";

vi.mock("@/lib/navigate", () => ({ useNavigate: () => () => {} }));

beforeEach(() => {
  window.localStorage.clear();
  vi.useRealTimers();
  go("/note", true);
});

describe("Note screen", () => {
  it("[AC-008] shows the full plain-text content of the note selected from the list", async () => {
    createNote("First note, picked second");
    const selected = createNote("Second note, the one the user actually selected")!;

    go(`/note/${selected.id}`, true);
    render(Note);
    await tick();

    expect(
      screen.getAllByText("Second note, the one the user actually selected").length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText("First note, picked second")).toHaveLength(0);
  });
  it("[AC-003] does not save an empty note when a new note is left without text", async () => {
    render(Note);
    await tick();

    const writeButton = screen.getAllByRole("button", { name: /write a note/i })[0];
    writeButton.click();
    await tick();

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    cancelButton.click();
    await tick();

    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-001] creates and saves a new note with the typed text", async () => {
    render(Note);
    await tick();

    screen.getAllByRole("button", { name: /write a note/i })[0].click();
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "Remember the bread needs 20g more water";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    const saveButton = screen.getByRole("button", { name: /save note/i });
    saveButton.click();

    // the screen simulates a short save delay before persisting
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].content).toBe("Remember the bread needs 20g more water");
  });

  it("[AC-002] stores markdown symbols typed into the note as plain text, not formatting", async () => {
    render(Note);
    await tick();

    screen.getAllByRole("button", { name: /write a note/i })[0].click();
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "# Heading\n**bold** and _italic_";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].content).toBe("# Heading\n**bold** and _italic_");
  });

  it("[AC-004] edits an existing note's text and shows the updated text the next time it is viewed", async () => {
    render(Note);
    await tick();

    screen.getAllByRole("button", { name: /write a note/i })[0].click();
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "Original note text";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    expect(loadNotes()[0].content).toBe("Original note text");

    screen.getByRole("button", { name: /edit note/i }).click();
    await tick();

    const editTextarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    editTextarea.value = "Updated note text";
    editTextarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save changes/i }).click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].content).toBe("Updated note text");
    expect(screen.getAllByText("Updated note text").length).toBeGreaterThan(0);
  });

  it("[AC-005] prompts instead of saving a broken entry when all text is removed from an existing note", async () => {
    render(Note);
    await tick();

    screen.getAllByRole("button", { name: /write a note/i })[0].click();
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "Text that will be emptied";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    expect(loadNotes()).toHaveLength(1);

    screen.getByRole("button", { name: /edit note/i }).click();
    await tick();

    const editTextarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    editTextarea.value = "   ";
    editTextarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save changes/i }).click();
    await tick();

    expect(screen.getByText("This note has no text left")).toBeTruthy();
    // the existing note's saved content is untouched: no broken, half-saved entry
    expect(loadNotes()).toHaveLength(1);
    expect(loadNotes()[0].content).toBe("Text that will be emptied");

    screen.getByRole("button", { name: /delete this note/i }).click();
    await tick();
    screen.getByRole("button", { name: /^delete note$/i }).click();
    await tick();

    expect(loadNotes()).toHaveLength(0);
  });

  it("[AC-012] removes a saved note from the list and from storage once the deletion is confirmed", async () => {
    const note = createNote("Note to be deleted")!;
    createNote("Another note that stays");

    go(`/note/${note.id}`, true);
    render(Note);
    await tick();

    screen.getByRole("button", { name: /^delete$/i }).click();
    await tick();

    screen.getByRole("button", { name: /^delete note$/i }).click();
    await tick();

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored.some((n) => n.id === note.id)).toBe(false);
    expect(screen.queryAllByText("Note to be deleted")).toHaveLength(0);
  });

  it("[AC-013] keeps the note unchanged when the deletion is cancelled", async () => {
    const note = createNote("Note to keep")!;

    go(`/note/${note.id}`, true);
    render(Note);
    await tick();

    screen.getByRole("button", { name: /^delete$/i }).click();
    await tick();

    expect(screen.getByRole("alertdialog")).toBeTruthy();

    screen.getByRole("button", { name: /keep note/i }).click();
    await tick();

    const stored = loadNotes();
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(note.id);
    expect(stored[0].content).toBe("Note to keep");
    expect(screen.getAllByText("Note to keep").length).toBeGreaterThan(0);
  });

  it("[AC-005] lets the user go back to the text instead of losing the emptied edit", async () => {
    render(Note);
    await tick();

    screen.getAllByRole("button", { name: /write a note/i })[0].click();
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "Keep this note alive";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    await tick();

    screen.getByRole("button", { name: /edit note/i }).click();
    await tick();

    const editTextarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    editTextarea.value = "";
    editTextarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save changes/i }).click();
    await tick();

    expect(screen.getByText("This note has no text left")).toBeTruthy();

    screen.getByRole("button", { name: /back to the text/i }).click();
    await tick();

    // still editing, nothing was persisted as a broken entry
    expect(screen.getByLabelText("Note text")).toBeTruthy();
    expect(loadNotes()).toHaveLength(1);
    expect(loadNotes()[0].content).toBe("Keep this note alive");
  });
});
