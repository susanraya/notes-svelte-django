import { render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { describe, expect, it, vi } from "vitest";

import Help from "./Help.svelte";

vi.mock("@/lib/navigate", () => ({ useNavigate: () => () => {} }));

describe("How this works help screen", () => {
  it("[AC-020] explains how to create a note", async () => {
    render(Help);
    await tick();

    expect(screen.getByText("Write it down")).toBeInTheDocument();
    expect(
      screen.getByText(/Open My Notes and press New note\. Type straight into the page/),
    ).toBeInTheDocument();
  });

  it("[AC-020] explains how to find a note", async () => {
    render(Help);
    await tick();

    expect(screen.getByText("Find it later")).toBeInTheDocument();
    expect(
      screen.getByText(/The search box above the list reads the text inside every note/),
    ).toBeInTheDocument();
  });

  it("[AC-020] explains how to delete a note", async () => {
    render(Help);
    await tick();

    expect(screen.getByText("Delete what you no longer need")).toBeInTheDocument();
    expect(screen.getByText(/Open the note, choose Delete, then confirm/)).toBeInTheDocument();
  });

  it("[AC-020] explains notes are stored only in this browser on this device", async () => {
    render(Help);
    await tick();

    expect(screen.getByText("Where your notes live")).toBeInTheDocument();
    expect(
      screen.getByText(/Every note stays inside this browser on this device/),
    ).toBeInTheDocument();
  });

  it("[AC-020] explains notes are lost if browser data is cleared", async () => {
    render(Help);
    await tick();

    expect(
      screen.getByText(
        "Clearing browser data for this site removes all fourteen notes, with nothing to restore from.",
      ),
    ).toBeInTheDocument();
  });
});
