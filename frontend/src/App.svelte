<script module lang="ts">
  import type { Component } from "svelte";

  import Notes from "./screens/Notes.svelte";
  import Note from "./screens/Note.svelte";
  import Help from "./screens/Help.svelte";

  // Screens marked bare (shown before sign-in, or hidden from the menu) render on their own.
  export const routes: Array<{ path: string; component: Component; bare?: boolean }> = [
    { path: "/notes", component: Notes },
    { path: "/note", component: Note },
    { path: "/note/:id", component: Note },
    { path: "/help", component: Help },
  ];
  // Where an unknown path lands.
  export const fallback = "/notes";
</script>

<script lang="ts">
  import { go, location, matches } from "./lib/router.svelte";

  const current = $derived(routes.find((route) => matches(route.path, location.path)));

  $effect(() => {
    if (!current) go(fallback, true);
  });

  function linkClass(path: string): string {
    const active = path === "/" ? location.path === "/" : location.path.startsWith(path);
    return [
      "flex items-center gap-2 rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
      active ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
    ].join(" ");
  }

  function follow(event: MouseEvent, path: string): void {
    event.preventDefault();
    go(path);
  }
</script>

{#if current?.bare}
  <current.component />
{:else if current}
  <div class="flex min-h-screen w-full flex-col sm:flex-row">
    <aside
      class="w-full shrink-0 border-b p-3 sm:w-56 sm:border-b-0 sm:border-r sm:p-4"
      style="background-color: var(--brand-surface); border-color: var(--brand-border)"
    >
      <p
        class="mb-2 px-3 text-sm font-semibold sm:mb-4"
        style="font-family: var(--brand-font-heading)"
      >
        notes svelte django
      </p>
      <nav aria-label="App menu" class="flex flex-row flex-wrap gap-1 sm:flex-col">
        <a href="/notes" class={linkClass("/notes")} onclick={(event) => follow(event, "/notes")}>
          My Notes
        </a>
        <a href="/note" class={linkClass("/note")} onclick={(event) => follow(event, "/note")}>
          Note
        </a>
        <a href="/help" class={linkClass("/help")} onclick={(event) => follow(event, "/help")}>
          How this works
        </a>
      </nav>
    </aside>
    <main class="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
      <current.component />
    </main>
  </div>
{/if}
