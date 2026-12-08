<script>
  /* eslint-disable @typescript-eslint/no-unused-vars -- generated imports, matched generously */
  import { Badge, Button, Empty, Icon, Input, Label, Textarea } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";

  const navigate = useNavigate();

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TODAY = "2026-12-08";

  const SEED_NOTES = [
    {
      id: "n-19",
      content:
        "Bike shop on Lindower Str. closes at 18:00.\nRear brake pads, and ask whether they still stock 700x35 tyres before Saturday.",
      created_at: "2026-12-08T08:51:00",
      updated_at: "2026-12-08T09:14:00",
    },
    {
      id: "n-18",
      content:
        "Sourdough, the loaf that actually worked\n420g water, 500g flour, 100g starter, 10g salt. Stretch and fold every 30 minutes for two hours, then fridge overnight.",
      created_at: "2026-12-07T19:40:00",
      updated_at: "2026-12-07T21:05:00",
    },
    {
      id: "n-17",
      content:
        "Call Mum back about Sunday.\nShe said 13:00 but the train from Hamburg gets in at 12:40, so that is cutting it close. Suggest 14:00 instead.",
      created_at: "2026-12-07T11:02:00",
      updated_at: "2026-12-07T11:02:00",
    },
    {
      id: "n-16",
      content:
        "Books to find\nThe Dispossessed. A Month in the Country. Hav. The second one is out of print, try the stall at Boxhagener Platz on Sunday morning.",
      created_at: "2026-12-05T16:28:00",
      updated_at: "2026-12-05T16:33:00",
    },
    {
      id: "n-15",
      content:
        "Router reset, written down this time\nHold the pin in for 10 seconds and wait for the light to stop blinking. The network name is on the sticker underneath.",
      created_at: "2026-12-04T22:11:00",
      updated_at: "2026-12-04T22:11:00",
    },
    {
      id: "n-14",
      content:
        "Interview notes, Thursday\nThey want someone who can carry the migration alone. Ask about the on-call rota and who owns the Django side after Ravi leaves.",
      created_at: "2026-12-03T09:55:00",
      updated_at: "2026-12-03T17:20:00",
    },
    {
      id: "n-13",
      content:
        "Plant watering while I am away\nThe fig gets water on Saturdays, the monstera every ten days. The one in the bathroom needs nothing until February.",
      created_at: "2026-12-01T07:46:00",
      updated_at: "2026-12-01T07:46:00",
    },
    {
      id: "n-12",
      content:
        "Flat deposit: 1,450 EUR, transferred 14 November.\nKeep the bank confirmation until the handover protocol is signed by both of us.",
      created_at: "2026-11-28T13:09:00",
      updated_at: "2026-11-30T10:17:00",
    },
  ];

  const PREVIEW_STATES = [
    { key: "ready", label: "notes saved" },
    { key: "loading", label: "reading storage" },
    { key: "firstuse", label: "first use" },
    { key: "error", label: "storage blocked" },
  ];

  function titleOf(content) {
    const first = content.split("\n")[0].trim();
    return first.length > 58 ? first.slice(0, 58).trimEnd() + "..." : first;
  }

  function bodyOf(content) {
    const rest = content.split("\n").slice(1).join(" ").trim() || content.trim();
    return rest.length > 104 ? rest.slice(0, 104).trimEnd() + "..." : rest;
  }

  function stamp(iso) {
    const day = iso.slice(0, 10);
    const time = iso.slice(11, 16);
    if (day === TODAY) return "Edited today, " + time;
    const parts = day.split("-");
    return "Edited " + Number(parts[2]) + " " + MONTHS[Number(parts[1]) - 1] + ", " + time;
  }

  let notes = $state(SEED_NOTES);
  let query = $state("");
  let viewState = $state("ready");
  let blank = $state(false);
  let draft = $state("");
  let saved = $state(false);
  let composerEl;

  const line = brand.neutralColor + "33";
  const faint = brand.neutralColor + "14";

  const live = $derived(viewState === "firstuse" ? [] : notes);
  const q = $derived(query.trim().toLowerCase());
  const filtered = $derived(q ? live.filter((n) => n.content.toLowerCase().includes(q)) : live);

  const items = $derived(
    filtered.map((n) => ({
      id: n.id,
      title: titleOf(n.content),
      subtitle: bodyOf(n.content),
      meta: stamp(n.updated_at),
      badge: n.fresh ? "New" : undefined,
    }))
  );

  function createNote(values) {
    const text = (values && values.content ? values.content : "").replace(/\s+$/, "");
    if (!text.trim()) {
      blank = true;
      saved = false;
      return;
    }
    blank = false;
    const now = new Date().toISOString().slice(0, 16);
    notes = [
      { id: "n-" + (20 + notes.length), content: text, created_at: now, updated_at: now, fresh: true },
      ...notes,
    ];
    if (viewState === "firstuse") viewState = "ready";
    draft = "";
    saved = true;
    query = "";
  }

  function focusComposer() {
    viewState = "ready";
    const el = composerEl && composerEl.querySelector("textarea");
    if (el) el.focus();
  }
</script>

<div
  class="mx-auto w-full max-w-[1024px] px-4 py-6 sm:px-6"
  style="font-family: {brand.fontBody}; color: {brand.primaryColor}; background-color: {brand.backgroundColor}"
>
  <header class="flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 class="text-[24px] leading-tight" style="font-family: {brand.fontHeading}">My Notes</h1>
      <p class="mt-1 text-[14px]" style="color: {brand.neutralColor}">
        Plain text, kept in this browser. No account, nothing to pay for.
      </p>
    </div>
    <div class="text-right">
      <p
        class="text-[21px] leading-none"
        style="font-family: {brand.fontHeading}; font-variant-numeric: tabular-nums"
      >
        {live.length}
      </p>
      <p class="mt-1 text-[13px]" style="color: {brand.neutralColor}">
        {live.length === 1 ? "note on this device" : "notes on this device"}
      </p>
    </div>
  </header>

  <section
    bind:this={composerEl}
    aria-labelledby="composer-heading"
    class="mt-6 px-4 py-6 sm:px-6"
    style="border: 1px solid {line}; border-radius: {brand.radius}"
  >
    <h2 id="composer-heading" class="text-[21px]" style="font-family: {brand.fontHeading}">
      Write it down
    </h2>
    <p class="mt-1 mb-4 text-[14px]" style="color: {brand.neutralColor}">
      Only the text is kept. Markdown symbols stay as typed, and images or attachments are not stored.
    </p>

    <form
      onsubmit={(e) => {
        e.preventDefault();
        createNote({ content: draft });
      }}
    >
      <Label for="note-content" class="text-[13px]">Note text</Label>
      <Textarea
        id="note-content"
        bind:value={draft}
        rows="4"
        oninput={() => {
          blank = false;
          saved = false;
        }}
        placeholder="Dentist moved to Thursday 15:30, entrance on the courtyard side."
        class="mt-1 w-full"
      />
      <div class="mt-4">
        <Button type="submit" class="min-h-[44px]">
          <Icon name="Plus" class="h-4 w-4" aria-hidden="true" /> Save note
        </Button>
      </div>
    </form>

    {#if saved}
      <p role="status" class="mt-3 flex items-start gap-2 text-[14px]">
        <Icon name="CheckCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Saved in this browser. It is at the top of the list.
      </p>
    {/if}
    {#if blank}
      <p role="status" class="mt-3 flex items-start gap-2 text-[14px]">
        <Icon name="AlertCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        An empty note is not saved. Type something first, even one line.
      </p>
    {/if}
  </section>

  <section aria-labelledby="list-heading" class="mt-10">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <h2 id="list-heading" class="text-[21px]" style="font-family: {brand.fontHeading}">
        Saved notes
      </h2>
      <p class="text-[13px]" style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums">
        {#if viewState === "loading"}
          Reading this browser's storage
        {:else if viewState === "error"}
          List unavailable
        {:else if q}
          Showing {filtered.length} of {live.length}
        {:else}
          {live.length} saved
        {/if}
      </p>
    </div>

    <div class="mt-4 flex flex-wrap items-end gap-2">
      <div class="min-w-[200px] flex-1">
        <Label for="note-search" class="text-[13px]">Search your notes</Label>
        <Input
          id="note-search"
          type="search"
          bind:value={query}
          onkeydown={(e) => {
            if (e.key === "Escape") query = "";
          }}
          placeholder="deposit, train, tyres"
          class="mt-1 w-full"
        />
      </div>
      <Button
        variant="secondary"
        onclick={() => (query = "")}
        disabled={query === ""}
        class="min-h-[44px]"
      >
        <Icon name="X" class="h-4 w-4" aria-hidden="true" /> Clear search
      </Button>
    </div>
    <p class="mt-2 text-[13px]" style="color: {brand.neutralColor}">
      Matches any text inside a note, not just the first line.
    </p>

    <div class="mt-4">
      {#if viewState === "loading"}
        <ul aria-busy="true" class="space-y-2" style="list-style: none; margin: 0; padding: 0">
          {#each [0, 1, 2, 3] as i (i)}
            <li
              class="animate-pulse px-4 py-4"
              style="border: 1px solid {line}; border-radius: {brand.radius}"
            >
              <div class="h-4 w-1/2 rounded" style="background-color: {faint}"></div>
              <div class="mt-2 h-3 w-5/6 rounded" style="background-color: {faint}"></div>
            </li>
          {/each}
        </ul>
      {:else if viewState === "error"}
        <div
          class="px-4 py-6 sm:px-6"
          style="border: 1px solid {brand.primaryColor}; border-radius: {brand.radius}"
        >
          <h3 class="flex items-center gap-2 text-[18px]" style="font-family: {brand.fontHeading}">
            <Icon name="AlertCircle" class="h-4 w-4" aria-hidden="true" />
            This browser would not open your notes
          </h3>
          <p class="mt-2 max-w-[60ch] text-[14px]" style="color: {brand.neutralColor}">
            Site data is blocked for this page, so the list cannot be read. Your notes are still on the device.
            Allow site data in the browser settings, then read them again. What you typed above is kept.
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <Button onclick={() => (viewState = "ready")} class="min-h-[44px]">Read notes again</Button>
            <Button variant="secondary" onclick={() => navigate("help")} class="min-h-[44px]">
              How this works
            </Button>
          </div>
        </div>
      {:else if live.length === 0}
        <Empty
          title="Nothing saved yet"
          description="Your notes will sit here, newest first. Write the first one in the box above and it is kept on this device."
        >
          {#snippet action()}
            <Button onclick={focusComposer} class="min-h-[44px]">
              <Icon name="Plus" class="h-4 w-4" aria-hidden="true" /> Start your first note
            </Button>
          {/snippet}
        </Empty>
      {:else if filtered.length === 0}
        <Empty
          title={'No note contains "' + query.trim() + '"'}
          description="Search reads the whole text of every note. Try a shorter word, or clear the search to see all of them again."
        >
          {#snippet action()}
            <Button variant="secondary" onclick={() => (query = "")} class="min-h-[44px]">
              Show all notes
            </Button>
          {/snippet}
        </Empty>
      {:else}
        <div>
          <ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid {line}">
            {#each items as item (item.id)}
              <li style="border-bottom: 1px solid {line}">
                <button
                  type="button"
                  onclick={() => navigate("note")}
                  class="flex w-full min-h-[44px] items-start justify-between gap-4 px-3 py-4 text-left transition-colors duration-200 ease-in-out hover:bg-black/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                  style="border-radius: {brand.radius}; outline-color: {brand.primaryColor}"
                >
                  <span class="min-w-0 flex-1">
                    <span class="flex flex-wrap items-center gap-2">
                      <span class="text-[16px] leading-snug">{item.title}</span>
                      {#if item.badge}
                        <Badge>{item.badge}</Badge>
                      {/if}
                    </span>
                    <span class="mt-1 block truncate text-[14px]" style="color: {brand.neutralColor}">
                      {item.subtitle}
                    </span>
                    <span
                      class="mt-1 block text-[13px] sm:hidden"
                      style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums"
                    >
                      {item.meta}
                    </span>
                  </span>
                  <span class="hidden shrink-0 items-center gap-2 pt-0.5 sm:flex">
                    <span
                      class="text-[13px]"
                      style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums"
                    >
                      {item.meta}
                    </span>
                    <Icon name="ChevronRight" class="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    </div>
  </section>

  <footer class="mt-10 pt-6" style="border-top: 1px solid {line}">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <p class="max-w-[62ch] text-[14px]" style="color: {brand.neutralColor}">
        Notes are written to this browser on this device only. There is no sign-in, no sync and no copy on a
        server, so clearing browser data clears the notes. Open a note to read, change or delete it.
      </p>
      <Button variant="secondary" onclick={() => navigate("help")} class="min-h-[44px]">
        <Icon name="FileText" class="h-4 w-4" aria-hidden="true" /> How this works
      </Button>
    </div>
    <div class="mt-6 flex flex-wrap items-center gap-2 text-[13px]" style="color: {brand.neutralColor}">
      <span>Preview this screen as:</span>
      {#each PREVIEW_STATES as s (s.key)}
        <button
          type="button"
          onclick={() => (viewState = s.key)}
          aria-pressed={viewState === s.key}
          class="min-h-[32px] px-3 py-1 transition-colors duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style="border-radius: 999px; border: 1px solid {viewState === s.key
            ? brand.primaryColor
            : line}; color: {viewState === s.key
            ? brand.backgroundColor
            : brand.neutralColor}; background-color: {viewState === s.key
            ? brand.primaryColor
            : 'transparent'}; outline-color: {brand.primaryColor}"
        >
          {s.label}
        </button>
      {/each}
    </div>
  </footer>
</div>
