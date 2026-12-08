import { render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { loadNotes } from "@/lib/notes";

import Notes from "./Notes.svelte";

vi.mock("@/lib/navigate", () => ({ useNavigate: () => () => {} }));

beforeEach(() => {
  window.localStorage.clear();
});

describe("My Notes screen", () => {
  it("[AC-001] shows a newly created note with its text in the list", async () => {
    render(Notes);
    await tick();

    const textarea = screen.getByLabelText("Note text") as HTMLTextAreaElement;
    textarea.value = "Dentist moved to Thursday 15:30";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await tick();

    expect(screen.getAllByText("Dentist moved to Thursday 15:30").length).toBeGreaterThan(0);
    expect(loadNotes()).toHaveLength(1);
  });

  it("[AC-003] never shows a note that was left empty", async () => {
    render(Notes);
    await tick();

    screen.getByRole("button", { name: /save note/i }).click();
    await tick();

    expect(screen.getByText(/an empty note is not saved/i)).toBeInTheDocument();
    expect(screen.getByText("Nothing saved yet")).toBeInTheDocument();
    expect(loadNotes()).toHaveLength(0);
  });
});
