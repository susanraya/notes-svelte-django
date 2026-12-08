import { fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createNote, loadNotes } from "@/lib/notes";

import Notes from "./Notes.svelte";

vi.mock("@/lib/navigate", () => ({ useNavigate: () => () => {} }));

beforeEach(() => {
  window.localStorage.clear();
});

describe("My Notes screen", () => {
  it("[AC-006] shows each saved note in the list so they can be told apart", async () => {
    createNote("Dentist moved to Thursday 15:30");
    createNote("Pick up train tickets at the station");
    render(Notes);
    await tick();

    expect(screen.getAllByText("Dentist moved to Thursday 15:30").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Pick up train tickets at the station").length).toBeGreaterThan(0);
    expect(screen.getByText("2 saved")).toBeInTheDocument();
  });

  it("[AC-007] shows an empty state with creation guidance when there are no notes", async () => {
    render(Notes);
    await tick();

    expect(screen.getByText("Nothing saved yet")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Your notes will sit here, newest first. Write the first one in the box above and it is kept on this device.",
      ),
    ).toBeInTheDocument();
  });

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

  it("[AC-009] typing a word shows only the notes whose text contains it", async () => {
    createNote("Dentist moved to Thursday 15:30");
    createNote("Pick up train tickets at the station");
    render(Notes);
    await tick();

    const search = screen.getByLabelText("Search your notes") as HTMLInputElement;
    await fireEvent.input(search, { target: { value: "train" } });
    await tick();

    expect(screen.queryByText("Dentist moved to Thursday 15:30")).not.toBeInTheDocument();
    expect(screen.getAllByText("Pick up train tickets at the station").length).toBeGreaterThan(0);
  });

  it("[AC-010] clearing the search shows the full list of all notes again", async () => {
    createNote("Dentist moved to Thursday 15:30");
    createNote("Pick up train tickets at the station");
    render(Notes);
    await tick();

    const search = screen.getByLabelText("Search your notes") as HTMLInputElement;
    await fireEvent.input(search, { target: { value: "train" } });
    await tick();
    expect(screen.queryByText("Dentist moved to Thursday 15:30")).not.toBeInTheDocument();

    screen.getByRole("button", { name: /clear search/i }).click();
    await tick();

    expect(screen.getAllByText("Dentist moved to Thursday 15:30").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Pick up train tickets at the station").length).toBeGreaterThan(0);
  });

  it("[AC-011] shows a clear no-matches message when the search finds nothing", async () => {
    createNote("Dentist moved to Thursday 15:30");
    render(Notes);
    await tick();

    const search = screen.getByLabelText("Search your notes") as HTMLInputElement;
    await fireEvent.input(search, { target: { value: "spaceship" } });
    await tick();

    expect(screen.getByText('No note contains "spaceship"')).toBeInTheDocument();
    expect(screen.queryByText("Dentist moved to Thursday 15:30")).not.toBeInTheDocument();
  });
});
