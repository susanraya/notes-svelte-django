<script>
  import { Button, Empty, Icon, Input, Label } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";

  const navigate = useNavigate();

  const hair = `color-mix(in srgb, ${brand.primaryColor} 12%, transparent)`;
  const faint = `color-mix(in srgb, ${brand.primaryColor} 4%, transparent)`;
  const muted = brand.neutralColor;

  const steps = [
    {
      n: "1",
      title: "Write it down",
      body: "Open My Notes and press New note. Type straight into the page: the text is kept as you go. A note you leave without typing anything is not kept, so a mis-tap costs you nothing.",
    },
    {
      n: "2",
      title: "Find it later",
      body: "The search box above the list reads the text inside every note. Type part of a word, like rent or Nalini, and the list narrows to the notes that contain it. Empty the box and the whole list comes back.",
    },
    {
      n: "3",
      title: "Delete what you no longer need",
      body: "Open the note, choose Delete, then confirm. It leaves the list and leaves this browser. Choose Cancel and the note stays exactly as it was. There is no bin to restore from, so confirm only when you mean it.",
    },
  ];

  const questions = [
    {
      id: "q-account",
      q: "Do I need an account or a password?",
      a: "No. There is no sign-in step and no payment step. Opening notes svelte django on this device is the whole setup: anyone who can unlock the device can read the notes, so treat it like a paper pad rather than a safe.",
    },
    {
      id: "q-where",
      q: "Where exactly are my notes kept?",
      a: "In this browser's own storage on this device, under a single key named notes-svelte-django. Each note holds its text, the time it was created and the time it was last changed. Nothing is uploaded and no copy exists anywhere else.",
    },
    {
      id: "q-cleared",
      q: "What happens if I clear my browser data?",
      a: "The notes go with it. Clearing site data, using a cleanup tool, or uninstalling the browser removes them for good. There is no export, no backup and no undo, so copy anything you would hate to lose somewhere else.",
      warn: "Notes are not recoverable after browser data is cleared.",
    },
    {
      id: "q-plain",
      q: "Can I use markdown, bold text or add a photo?",
      a: "Notes are plain text only. Typing # Shopping or **important** stores those characters as you typed them, nothing turns bold or becomes a heading, and there is no way to attach an image or a file. Folders and tags do not exist either: search is how you find things.",
    },
    {
      id: "q-phone",
      q: "Why can't I see these notes on my phone?",
      a: "Because they never left this browser. There is no sync and no account to sign into elsewhere, so a second device or even a second browser on this one starts with an empty list.",
    },
    {
      id: "q-private",
      q: "What if the browser blocks storage?",
      a: "A private window, or a strict privacy setting, can refuse to keep anything. When that happens the list still works for the session but says so at the top, and everything disappears when the window closes. Open the app in a normal window to keep your notes.",
      warn: "Storage blocked: notes last only until this window closes.",
    },
  ];

  let query = $state("");
  let openId = $state("q-where");
  let storageState = $state("ok");
  let lastChecked = $state("today at 09:42");
  const clockTimes = ["today at 11:05", "today at 13:27", "today at 16:48", "today at 18:02"];
  let tick = 0;
  let timer = null;

  const results = $derived(
    questions.filter((item) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (item.q + " " + item.a).toLowerCase().includes(q);
    }),
  );

  function toggle(id) {
    openId = openId === id ? null : id;
  }

  function recheck() {
    storageState = "checking";
    clearTimeout(timer);
    timer = setTimeout(() => {
      storageState = "ok";
      lastChecked = clockTimes[tick % clockTimes.length];
      tick += 1;
    }, 900);
  }

  $effect(() => () => clearTimeout(timer));
</script>

<div
  class="mx-auto w-full max-w-[1024px] px-6 py-10"
  style="font-family: {brand.fontBody}; color: {brand.primaryColor}; background-color: {brand.backgroundColor};"
>
  <header class="max-w-[640px]">
    <h1 class="text-[24px] leading-tight" style="font-family: {brand.fontHeading};">
      How this works
    </h1>
    <p class="mt-3 text-[16px] leading-[1.6]" style="color: {muted};">
      notes svelte django is a plain-text pad that lives in this browser. Three things to know
      before you start: how a note gets written, how search finds it again, and what happens to it
      if you clear your browser data.
    </p>
    <div class="mt-6 flex flex-wrap items-center gap-3">
      <Button
        class="min-h-[44px] rounded-full px-6 text-[14px]"
        style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
        onclick={() => navigate("notes")}
      >
        <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
        Write a note
      </Button>
      <button
        type="button"
        class="min-h-[44px] rounded-full px-4 text-[14px] underline underline-offset-4 transition-colors duration-200 ease-in-out hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style="color: {muted}; --tw-ring-color: {brand.primaryColor};"
        onclick={() => navigate("note")}
      >
        Open the note I had open last
      </button>
    </div>
  </header>

  <section aria-labelledby="steps-heading" class="mt-10">
    <h2 id="steps-heading" class="text-[21px]" style="font-family: {brand.fontHeading};">
      Three things you can do
    </h2>
    <ol class="mt-6 border-t" style="border-color: {hair};">
      {#each steps as step (step.n)}
        <li
          class="grid gap-3 border-b py-6 sm:grid-cols-[56px_1fr] sm:gap-6"
          style="border-color: {hair};"
        >
          <span
            class="text-[24px] leading-none"
            style="font-family: {brand.fontHeading}; color: {muted}; font-variant-numeric: tabular-nums;"
            >{step.n}</span
          >
          <div>
            <h3 class="text-[18px]" style="font-family: {brand.fontHeading};">{step.title}</h3>
            <p class="mt-2 max-w-[62ch] text-[16px] leading-[1.6]" style="color: {muted};">
              {step.body}
            </p>
          </div>
        </li>
      {/each}
    </ol>
  </section>

  <section aria-labelledby="storage-heading" class="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
    <div>
      <h2 id="storage-heading" class="text-[21px]" style="font-family: {brand.fontHeading};">
        Where your notes live
      </h2>
      <p class="mt-3 max-w-[62ch] text-[16px] leading-[1.6]" style="color: {muted};">
        Every note stays inside this browser on this device. There is no server holding a copy, no
        account to sign into on another machine, and no backup running in the background. That keeps
        the app free and instant, and it means the notes are only as safe as this browser profile.
      </p>
      <ul class="mt-4 flex flex-wrap gap-2">
        {#each ["No account", "No sync", "No backup or export"] as item (item)}
          <li
            class="flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px]"
            style="border-color: {hair}; color: {muted};"
          >
            <Icon name="X" class="h-3.5 w-3.5" aria-hidden="true" />
            {item}
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-[6px] border p-6" style="border-color: {hair}; background-color: {faint};">
      <h3 class="text-[14px] font-medium">This browser, this device</h3>
      {#if storageState === "checking"}
        <div class="mt-4 space-y-3" aria-busy="true">
          <p class="text-[13px]" style="color: {muted};">Reading this browser's storage.</p>
          {#each [0, 1, 2] as row (row)}
            <div class="h-5 animate-pulse rounded-[4px]" style="background-color: {hair};"></div>
          {/each}
        </div>
      {:else}
        <dl class="mt-4 text-[14px]" style="font-variant-numeric: tabular-nums;">
          {#each [["Notes kept here", "14"], ["Space used", "9.3 KB"], ["Oldest note", "2 Mar 2026"], ["Sent to a server", "Never"]] as pair (pair[0])}
            <div
              class="flex items-baseline justify-between gap-4 border-b py-2 last:border-b-0"
              style="border-color: {hair};"
            >
              <dt style="color: {muted};">{pair[0]}</dt>
              <dd>{pair[1]}</dd>
            </div>
          {/each}
        </dl>
        <p class="mt-4 flex items-center gap-2 text-[13px]" style="color: {muted};">
          <Icon name="Clock" class="h-3.5 w-3.5" aria-hidden="true" />
          Checked {lastChecked}
        </p>
      {/if}
      <button
        type="button"
        class="mt-4 min-h-[44px] w-full rounded-full border text-[14px] transition-colors duration-200 ease-in-out hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50"
        style="border-color: {brand.primaryColor}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
        disabled={storageState === "checking"}
        onclick={recheck}
      >
        {storageState === "checking" ? "Checking storage" : "Check storage again"}
      </button>
      <p class="mt-3 text-[13px] leading-[1.5]" style="color: {muted};">
        Clearing browser data for this site removes all fourteen notes, with nothing to restore
        from.
      </p>
    </div>
  </section>

  <section aria-labelledby="questions-heading" class="mt-10">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 id="questions-heading" class="text-[21px]" style="font-family: {brand.fontHeading};">
        Questions people ask
      </h2>
      <div class="w-full sm:w-[320px]">
        <Label for="help-search" class="text-[13px]" style="color: {muted};"
          >Search the questions</Label
        >
        <div class="relative mt-2">
          <Icon
            name="Search"
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <Input
            id="help-search"
            type="text"
            bind:value={query}
            placeholder="deleted, phone, markdown"
            class="min-h-[44px] w-full rounded-[6px] border pl-9 pr-10 text-[14px]"
            style="border-color: {hair}; --tw-ring-color: {brand.primaryColor};"
          />
          {#if query}
            <button
              type="button"
              aria-label="Clear the help search"
              class="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full transition-opacity duration-200 ease-in-out hover:opacity-60 focus-visible:outline-none focus-visible:ring-2"
              style="--tw-ring-color: {brand.primaryColor};"
              onclick={() => (query = "")}
            >
              <Icon name="X" class="h-4 w-4" aria-hidden="true" />
            </button>
          {/if}
        </div>
      </div>
    </div>

    <p class="sr-only" aria-live="polite">{results.length} of {questions.length} questions shown</p>

    {#if results.length === 0}
      <div class="mt-6 rounded-[6px] border p-6" style="border-color: {hair};">
        <Empty
          title="Nothing here mentions that"
          description="No question matches “{query}”. Try a plainer word such as delete, storage or photo, or go to My Notes and search your own text instead."
        >
          {#snippet action()}
            <Button
              class="min-h-[44px] rounded-full px-5 text-[14px]"
              style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
              onclick={() => (query = "")}
            >
              Show all questions
            </Button>
          {/snippet}
        </Empty>
      </div>
    {:else}
      <ul class="mt-6 border-t" style="border-color: {hair};">
        {#each results as item (item.id)}
          <li class="border-b" style="border-color: {hair};">
            <h3>
              <button
                type="button"
                class="flex min-h-[44px] w-full items-center justify-between gap-4 py-4 text-left text-[16px] transition-opacity duration-200 ease-in-out hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style="--tw-ring-color: {brand.primaryColor};"
                aria-expanded={openId === item.id}
                aria-controls={"panel-" + item.id}
                onclick={() => toggle(item.id)}
              >
                <span>{item.q}</span>
                <Icon
                  name={openId === item.id ? "ChevronDown" : "ChevronRight"}
                  class="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </button>
            </h3>
            {#if openId === item.id}
              <div id={"panel-" + item.id} class="pb-6 pr-8">
                <p class="max-w-[62ch] text-[16px] leading-[1.6]" style="color: {muted};">
                  {item.a}
                </p>
                {#if item.warn}
                  <p
                    class="mt-4 flex items-start gap-2 rounded-[6px] border px-4 py-3 text-[13px] leading-[1.5]"
                    style="border-color: {brand.primaryColor}; background-color: {faint};"
                  >
                    <Icon name="AlertCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span><span class="font-medium">Worth knowing.</span> {item.warn}</span>
                  </p>
                {/if}
              </div>
            {/if}
          </li>
        {/each}
      </ul>
    {/if}
  </section>

  <footer
    class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
    style="border-color: {hair};"
  >
    <p class="text-[13px] leading-[1.5]" style="color: {muted};">
      notes svelte django. Free, plain text, and nothing leaves this browser.
    </p>
    <button
      type="button"
      class="flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[14px] underline underline-offset-4 transition-opacity duration-200 ease-in-out hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style="--tw-ring-color: {brand.primaryColor};"
      onclick={() => navigate("notes")}
    >
      <Icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true" />
      Back to My Notes
    </button>
  </footer>
</div>
