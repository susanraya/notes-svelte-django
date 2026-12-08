// Client-side, plain-text note storage.
//
// Notes live only in this browser (localStorage), never on a server: there is no
// endpoint for this story. Every note kept here is plain text only (AC-002) -- any
// markup, image or attachment a user pastes in is stripped before it is stored -- and
// an empty note is never written at all (AC-003).

export interface Note {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = "notes";

function hasStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

// Plain text only: strip HTML markup (rich text pasted in), markdown image syntax and
// any embedded data-URI image/attachment, keeping the surrounding text as typed.
export function stripFormatting(raw: string): string {
  let text = raw ?? "";
  // Rich text / HTML tags: drop the tags, keep their text content.
  text = text.replace(/<[^>]*>/g, "");
  // Markdown images: ![alt](url) -- drop entirely, nothing to show as an image here.
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  // Any embedded data URI (a pasted image or file attachment encoded inline).
  text = text.replace(/data:[^;,\s]+;base64,[A-Za-z0-9+/=]+/g, "");
  return text;
}

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `n-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function loadNotes(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
}

function persist(notes: Note[]): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage unavailable (private mode, quota, blocked): the note stays in memory only.
  }
}

// AC-001 + AC-002 + AC-003: creates and stores a new plain-text note, stripped of any
// formatting/image/attachment, newest first. Returns null -- and saves nothing -- when
// there is no text left once it is trimmed.
export function createNote(content: string): Note | null {
  const plain = stripFormatting(content);
  if (!plain.trim()) return null;
  const now = new Date().toISOString();
  const note: Note = { id: newId(), content: plain, created_at: now, updated_at: now };
  persist([note, ...loadNotes()]);
  return note;
}

// Updates an existing note's text in place. Returns null -- and changes nothing -- when
// the new text is empty once trimmed: emptying an existing note is not this story's
// concern to resolve here, so the caller decides what to do about it.
export function updateNote(id: string, content: string): Note | null {
  const plain = stripFormatting(content);
  if (!plain.trim()) return null;
  const now = new Date().toISOString();
  const notes = loadNotes();
  if (!notes.some((n) => n.id === id)) return null;
  const updated = notes.map((n) => (n.id === id ? { ...n, content: plain, updated_at: now } : n));
  persist(updated);
  return updated.find((n) => n.id === id) ?? null;
}

export function deleteNote(id: string): void {
  persist(loadNotes().filter((n) => n.id !== id));
}

// AC-009 + AC-010 + AC-011: a simple, case-insensitive text match against a note's
// content, with no advanced filters. An empty (or whitespace-only) query is treated as
// "no search": every note is returned, unfiltered, restoring the full list.
export function searchNotes(notes: Note[], query: string): Note[] {
  const q = query.trim().toLowerCase();
  if (!q) return notes;
  return notes.filter((n) => n.content.toLowerCase().includes(q));
}
