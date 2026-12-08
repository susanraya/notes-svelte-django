<script>
  /* eslint-disable @typescript-eslint/no-unused-vars -- generated imports, matched generously */
  import { Button, Empty, Icon, Label, Separator, Textarea } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";

  const navigate = useNavigate();

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function tint(hex, alpha) {
    const h = hex.replace("#", "");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  const fg = brand.primaryColor;
  const muted = brand.neutralColor;
  const line = tint(brand.primaryColor, 0.14);
  const soft = tint(brand.primaryColor, 0.04);
  const paper = brand.backgroundColor;

  const btnBase =
    "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-[14px] font-medium motion-safe:transition-colors motion-safe:duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const quiet =
    "inline-flex items-center gap-2 h-11 px-3 -ml-3 rounded-full text-[14px] motion-safe:transition-colors motion-safe:duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  function fmt(iso) {
    const d = new Date(iso);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
  }

  let notes = $state([
    {
      id: "n-0241",
      content:
        "Rye starter, second feed\n\n120 g rye, 120 g water at 28C. Fold at 10:30 and again at 14:00.\nBake Sunday: 250C with steam for 20 min, then 220C for 25.\nLast loaf came out tight. Try 20 g more water.",
      created_at: "2026-12-06T08:12:00",
      updated_at: "2026-12-07T09:40:00"
    },
    {
      id: "n-0238",
      content:
        "Flat viewing, Lindengatan 14\n\nAsk about the boiler age, who pays for the stairwell, bike storage in the yard.\nAgent is Mirela, viewing Thursday 11 Dec at 17:30.\nRent 9 400 per month, deposit two months.",
      created_at: "2026-12-05T19:02:00",
      updated_at: "2026-12-05T19:02:00"
    },
    {
      id: "n-0233",
      content:
        "Books to finish before the new year\n\nThe Dawn of Everything, page 212\nA Month in the Country\nPiranesi, reread\nReturn the library copy by 20 Dec",
      created_at: "2026-12-03T21:44:00",
      updated_at: "2026-12-04T07:19:00"
    },
    {
      id: "n-0229",
      content:
        "Packing for Tromso\n\nThree wool base layers, headlamp, the heavy gloves from the hall cupboard.\nFerry leaves 06:45. Print the ticket, the phone dies in the cold.",
      created_at: "2026-12-01T12:30:00",
      updated_at: "2026-12-02T18:05:00"
    },
    {
      id: "n-0221",
      content: "Dentist: Dr. Ahlberg, 14 Jan at 08:15. Bring the old x-rays in the brown envelope.",
      created_at: "2026-11-28T10:08:00",
      updated_at: "2026-11-28T10:08:00"
    },
    {
      id: "n-0214",
      content:
        "Kitchen shelf measurements\n\nWall width 1840 mm, bracket spacing 600 mm, depth 240 mm.\nOak board ordered 2 Dec, arrives week 51.",
      created_at: "2026-11-24T16:21:00",
      updated_at: "2026-11-30T08:55:00"
    }
  ]);

  let activeId = $state("n-0241");
  let mode = $state("read"); // read | edit | new
  let draft = $state("");
  let confirming = $state(false);
  let emptyPrompt = $state(false);
  let saving = $state(false);
  let error = $state("");
  let notice = $state("");
  let nextNumber = $state(242);
  let timer = null;

  const activeNote = $derived(notes.find((n) => n.id === activeId) || null);
  const editing = $derived(mode === "edit" || mode === "new");
  const shownText = $derived(editing ? draft : activeNote ? activeNote.content : "");
  const charCount = $derived(shownText.length);
  const wordCount = $derived(shownText.trim() ? shownText.trim().split(/\s+/).length : 0);

  const noticeClass = $derived(
    notice ? "mt-6 opacity-100 translate-y-0" : "opacity-0 -translate-y-1 h-0 overflow-hidden"
  );

  function titleOf(content) {
    const first = (content || "").split("\n").find((l) => l.trim());
    if (!first) return "Untitled note";
    return first.trim().length > 58 ? first.trim().slice(0, 58) + "…" : first.trim();
  }

  const heading = $derived(
    mode === "new" ? "New note" : activeNote ? titleOf(activeNote.content) : "No notes on this device"
  );

  $effect(() => {
    if (editing) {
      const el = document.getElementById("note-text");
      if (el && document.activeElement !== el) el.focus();
    }
  });

  $effect(() => {
    if (confirming) document.getElementById("confirm-delete")?.focus();
  });

  $effect(() => {
    return () => clearTimeout(timer);
  });

  function startNew() {
    clearTimeout(timer);
    saving = false;
    notice = "";
    error = "";
    emptyPrompt = false;
    confirming = false;
    draft = "";
    mode = "new";
  }

  function startEdit() {
    if (!activeNote) return;
    notice = "";
    error = "";
    confirming = false;
    draft = activeNote.content;
    mode = "edit";
  }

  function cancelEditing() {
    const hadText = draft.trim().length > 0;
    const wasNew = mode === "new";
    draft = "";
    error = "";
    emptyPrompt = false;
    mode = "read";
    notice = wasNew && hadText ? "Draft discarded. Nothing was saved to this browser." : "";
  }

  function saveDraft() {
    error = "";
    const text = draft;
    if (text.length > 10000) {
      error = `This note is ${text.length} characters. A note is stored up to 10,000 characters in this browser. Trim it and save again, your text is still here.`;
      return;
    }
    if (!text.trim()) {
      if (mode === "new") {
        mode = "read";
        draft = "";
        notice = "Nothing to save yet. An empty note is not stored on this device.";
        return;
      }
      emptyPrompt = true;
      return;
    }
    saving = true;
    const wasNew = mode === "new";
    timer = setTimeout(() => {
      const now = new Date().toISOString();
      if (wasNew) {
        const id = "n-0" + nextNumber;
        nextNumber += 1;
        notes = [{ id, content: text, created_at: now, updated_at: now }, ...notes];
        activeId = id;
        notice = "Note saved in this browser.";
      } else {
        notes = notes.map((n) => (n.id === activeId ? { ...n, content: text, updated_at: now } : n));
        notice = "Changes saved.";
      }
      saving = false;
      emptyPrompt = false;
      draft = "";
      mode = "read";
    }, 420);
  }

  function deleteNote() {
    const index = notes.findIndex((n) => n.id === activeId);
    const remaining = notes.filter((n) => n.id !== activeId);
    notes = remaining;
    activeId = remaining.length ? remaining[Math.min(index, remaining.length - 1)].id : "";
    confirming = false;
    emptyPrompt = false;
    draft = "";
    mode = "read";
    notice = remaining.length ? "Note deleted from this browser." : "Note deleted. Nothing is stored here now.";
  }

  function handleKey(event) {
    if (event.key !== "Escape") return;
    if (confirming) {
      confirming = false;
      notice = "Deletion cancelled. The note is unchanged.";
    } else if (editing) {
      cancelEditing();
    }
  }
</script>

<svelte:window onkeydown={handleKey} />

<div
  class="mx-auto w-full max-w-[1024px] px-4 sm:px-6 py-10"
  style="font-family: {brand.fontBody}; color: {fg}; background-color: {paper};"
>
  <button
    type="button"
    class={quiet}
    style="color: {muted}; outline-color: {fg};"
    onclick={() => navigate("notes")}
  >
    <Icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true" />
    All notes
  </button>

  <header class="mt-4 flex flex-wrap items-end justify-between gap-4">
    <div class="min-w-0">
      <h1 class="text-[24px] leading-tight" style="font-family: {brand.fontHeading};">{heading}</h1>
      <p class="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-[13px]" style="color: {muted}; font-variant-numeric: tabular-nums;">
        {#if mode === "new"}
          <span>Not saved yet</span>
          <span>Saving keeps it in this browser only</span>
        {:else if activeNote}
          <span>Created {fmt(activeNote.created_at)}</span>
          <span>Updated {fmt(activeNote.updated_at)}</span>
        {/if}
      </p>
    </div>

    {#if activeNote && !editing}
      <div class="flex flex-wrap gap-2">
        <Button
          class={btnBase}
          style="background-color: {fg}; color: {paper}; outline-color: {fg};"
          onclick={startEdit}
        >
          <Icon name="Edit" class="h-4 w-4" aria-hidden="true" />
          Edit note
        </Button>
        <Button
          class={btnBase + " border"}
          style="border-color: {line}; color: {fg}; background-color: transparent; outline-color: {fg};"
          onclick={() => { confirming = true; notice = ""; }}
        >
          <Icon name="Trash" class="h-4 w-4" aria-hidden="true" />
          Delete
        </Button>
        <Button
          class={btnBase + " border"}
          style="border-color: {line}; color: {fg}; background-color: transparent; outline-color: {fg};"
          onclick={startNew}
        >
          <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
          New note
        </Button>
      </div>
    {:else if !activeNote && !editing}
      <Button
        class={btnBase}
        style="background-color: {fg}; color: {paper}; outline-color: {fg};"
        onclick={startNew}
      >
        <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
        Write a note
      </Button>
    {/if}
  </header>

  <div
    role="status"
    aria-live="polite"
    class="motion-safe:transition-all motion-safe:duration-200 ease-in-out {noticeClass}"
  >
    {#if notice}
      <p
        class="flex items-start gap-2 rounded-[6px] border px-4 py-3 text-[14px]"
        style="border-color: {line}; background-color: {soft};"
      >
        <Icon name="CheckCircle" class="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
        <span>{notice}</span>
      </p>
    {/if}
  </div>

  <main class="mt-6">
    {#if !activeNote && !editing}
      <Empty
        title="No notes on this device"
        description="Nothing is stored in this browser yet. Write a note and it will be waiting here next time you open the app."
      >
        {#snippet action()}
          <Button
            class={btnBase}
            style="background-color: {fg}; color: {paper}; outline-color: {fg};"
            onclick={startNew}
          >
            <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
            Write a note
          </Button>
        {/snippet}
      </Empty>
    {:else}
      <div class="rounded-[6px] border" style="border-color: {line};">
        <div class="flex">
          <!-- margin rule: this app's notebook gutter -->
          <div
            class="hidden sm:flex w-12 shrink-0 flex-col items-center gap-2 border-r py-6"
            style="border-color: {line};"
            aria-hidden="true"
          >
            <Icon name="FileText" class="h-4 w-4" style="color: {muted};" />
            <span class="flex-1 w-px" style="background-color: {line};"></span>
          </div>

          <div class="min-w-0 flex-1 p-6">
            {#if editing}
              <div class="max-w-[68ch]">
                <Label for="note-text" class="text-[14px] font-medium">Note text</Label>
                <p class="mt-1 text-[13px]" style="color: {muted};">
                  Plain text only. Markdown symbols stay as the characters you type, and images or attachments are not
                  stored.
                </p>
                <Textarea
                  id="note-text"
                  bind:value={draft}
                  rows="14"
                  placeholder="Start typing. The first line becomes the note's title in the list."
                  class="mt-3 w-full rounded-[6px] border bg-transparent p-4 text-[16px] leading-[1.6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style="border-color: {line}; color: {fg}; outline-color: {fg};"
                  aria-describedby={error ? "note-error" : undefined}
                  aria-invalid={error ? "true" : undefined}
                />

                {#if error}
                  <p
                    id="note-error"
                    role="alert"
                    class="mt-3 flex items-start gap-2 rounded-[6px] border p-4 text-[14px]"
                    style="border-color: {fg}; background-color: {soft};"
                  >
                    <Icon name="AlertCircle" class="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                {/if}

                {#if emptyPrompt}
                  <div
                    role="alert"
                    class="mt-3 rounded-[6px] border p-4"
                    style="border-color: {fg}; background-color: {soft};"
                  >
                    <p class="text-[14px] font-medium">This note has no text left</p>
                    <p class="mt-1 text-[13px]" style="color: {muted};">
                      An empty note is not kept. Put some text back, or delete the note.
                    </p>
                    <div class="mt-4 flex flex-wrap gap-2">
                      <Button
                        class={btnBase + " border"}
                        style="border-color: {line}; color: {fg}; background-color: transparent; outline-color: {fg};"
                        onclick={() => { emptyPrompt = false; document.getElementById("note-text")?.focus(); }}
                      >
                        Back to the text
                      </Button>
                      <Button
                        class={btnBase}
                        style="background-color: {fg}; color: {paper}; outline-color: {fg};"
                        onclick={() => { emptyPrompt = false; confirming = true; }}
                      >
                        <Icon name="Trash" class="h-4 w-4" aria-hidden="true" />
                        Delete this note
                      </Button>
                    </div>
                  </div>
                {/if}

                <div class="mt-6 flex flex-wrap items-center gap-2">
                  <Button
                    class={btnBase}
                    style="background-color: {fg}; color: {paper}; outline-color: {fg};"
                    onclick={saveDraft}
                    disabled={saving}
                  >
                    <Icon name={saving ? "Clock" : "Check"} class="h-4 w-4" aria-hidden="true" />
                    {saving ? "Saving" : mode === "new" ? "Save note" : "Save changes"}
                  </Button>
                  <Button
                    class={btnBase + " border"}
                    style="border-color: {line}; color: {fg}; background-color: transparent; outline-color: {fg};"
                    onclick={cancelEditing}
                    disabled={saving}
                  >
                    Cancel
                  </Button>
                  <span class="text-[13px]" style="color: {muted};">Press Esc to cancel</span>
                </div>
              </div>
            {:else}
              <p class="max-w-[68ch] whitespace-pre-wrap text-[16px] leading-[1.6]">{activeNote?.content}</p>
            {/if}

            <p
              class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-[13px]"
              style="color: {muted}; font-variant-numeric: tabular-nums;"
            >
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
              <span class="rounded-full border px-3 py-1" style="border-color: {line};">Plain text</span>
            </p>
          </div>
        </div>
      </div>
    {/if}

    {#if confirming}
      <div
        class="mt-6 rounded-[6px] border p-6 motion-safe:transition-opacity motion-safe:duration-200 ease-in-out"
        style="border-color: {fg};"
        role="alertdialog"
        aria-labelledby="confirm-heading"
        aria-describedby="confirm-copy"
      >
        <h2 id="confirm-heading" class="text-[18px]" style="font-family: {brand.fontHeading};">
          Delete “{activeNote ? titleOf(activeNote.content) : "this note"}”?
        </h2>
        <p id="confirm-copy" class="mt-2 max-w-[68ch] text-[14px]" style="color: {muted};">
          It is removed from this browser straight away. There is no backup and no undo.
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
          <Button
            id="confirm-delete"
            class={btnBase}
            style="background-color: {fg}; color: {paper}; outline-color: {fg};"
            onclick={deleteNote}
          >
            <Icon name="Trash" class="h-4 w-4" aria-hidden="true" />
            Delete note
          </Button>
          <Button
            class={btnBase + " border"}
            style="border-color: {line}; color: {fg}; background-color: transparent; outline-color: {fg};"
            onclick={() => { confirming = false; notice = "Deletion cancelled. The note is unchanged."; }}
          >
            Keep note
          </Button>
        </div>
      </div>
    {/if}
  </main>

  <footer class="mt-10">
    <div style="background-color: {line};"><Separator class="h-px border-0 bg-transparent" /></div>
    <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
      <p class="max-w-[68ch] text-[13px]" style="color: {muted};">
        Saved in this browser on this device. No account, no sync, and clearing browser data removes every note.
      </p>
      <button
        type="button"
        class="inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[14px] motion-safe:transition-colors motion-safe:duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style="border-color: {line}; color: {fg}; outline-color: {fg};"
        onclick={() => navigate("help")}
      >
        How this works
        <Icon name="ChevronRight" class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </footer>
</div>
