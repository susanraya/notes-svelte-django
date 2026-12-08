import { render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, describe, expect, it } from "vitest";

import App from "./App.svelte";
import { go } from "./lib/router.svelte";

function setViewport(width: number): void {
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: width });
  window.dispatchEvent(new Event("resize"));
}

describe("App", () => {
  afterEach(() => {
    setViewport(1024);
  });

  it("renders a screen inside the app shell and shows its menu", async () => {
    go("/notes");
    const { container } = render(App);
    await tick();
    expect(container.textContent).toContain("My Notes");
  });

  it("[AC-017] on a mobile viewport, the menu stacks above the content and never scrolls the whole page sideways", async () => {
    setViewport(375);
    go("/notes");
    const { container } = render(App);
    await tick();

    const menu = screen.getByLabelText("App menu");
    const aside = menu.closest("aside") as HTMLElement;
    const main = container.querySelector("main") as HTMLElement;

    // The sidebar becomes a full-width bar that stacks above the content, and its links
    // wrap instead of forcing a horizontal scrollbar; the content column never claims a
    // fixed minimum width either.
    expect(aside.className).toContain("w-full");
    expect(aside.className).toContain("sm:w-56");
    expect(menu.className).toContain("flex-wrap");
    expect(main.className).toContain("min-w-0");
    expect(main.className).toContain("overflow-x-hidden");

    // Create and search remain reachable without horizontal scrolling.
    expect(screen.getByLabelText("Note text")).toBeInTheDocument();
    expect(screen.getByLabelText("Search your notes")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save note/i })).toBeInTheDocument();
  });

  it("[AC-018] on a desktop viewport, the menu stays a persistent side column and every feature is still usable", async () => {
    setViewport(1440);
    go("/notes");
    const { container } = render(App);
    await tick();

    const menu = screen.getByLabelText("App menu");
    const aside = menu.closest("aside") as HTMLElement;
    const wrapper = container.querySelector(":scope > div") as HTMLElement;

    // The larger screen keeps the sidebar and main content side by side.
    expect(wrapper.className).toContain("sm:flex-row");
    expect(aside.className).toContain("sm:w-56");
    expect(aside.className).toContain("sm:border-r");

    expect(screen.getByLabelText("Note text")).toBeInTheDocument();
    expect(screen.getByLabelText("Search your notes")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save note/i })).toBeInTheDocument();
  });
});
