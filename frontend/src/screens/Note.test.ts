import { render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { loadNotes } from "@/lib/notes";

import Note from "./Note.svelte";

vi.mock("@/lib/navigate", () => ({ useNavigate: () => () => {} }));

beforeEach(() => {
  window.localStorage.clear();
  vi.useRealTimers();
});

describe("Note screen", () => {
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
});
