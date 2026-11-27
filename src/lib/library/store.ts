"use client";

import { useSyncExternalStore } from "react";
import type { GameSummary } from "@/lib/games/types";
import { getSupabase } from "@/lib/supabase/client";
import { readLocal, STORAGE_KEY, writeLocal } from "./local";
import { removeGame, setRating, setStatus } from "./reducer";
import { deleteEntry, fetchLibrary, upsertEntries } from "./remote";
import { entriesToImport } from "./rows";
import type { Library, LibraryEntry, LibraryStatus } from "./types";

/**
 * The library lives in the browser until someone signs in, then in Supabase.
 * Components use `useLibraryState` and `libraryActions` and need not know which.
 */
export interface LibraryState {
  /** null while loading, or when loading failed (see `loadFailed`) */
  library: Library | null;
  /** Signed-in email; null when signed out */
  email: string | null;
  /** True once it is known whether someone is signed in */
  authReady: boolean;
  loadFailed: boolean;
  error: string | null;
  notice: string | null;
}

const INITIAL: LibraryState = {
  library: null,
  email: null,
  authReady: false,
  loadFailed: false,
  error: null,
  notice: null,
};

let state = INITIAL;
let userId: string | null = null;
let started = false;
/** Counts local changes, so a slow reload cannot overwrite a newer one. */
let edits = 0;
/** Account writes run one at a time so they reach the server in order. */
let queue: Promise<unknown> = Promise.resolve();
const listeners = new Set<() => void>();

function update(patch: Partial<LibraryState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

async function loadAccount(id: string) {
  const client = getSupabase();
  if (!client) return;
  try {
    const seen = edits;
    const remote = await fetchLibrary(client);
    if (id !== userId) return;
    const imported = entriesToImport(readLocal(), remote);
    if (imported.length > 0) await upsertEntries(client, id, imported);
    // Cleared only after the upload succeeded, so nothing can be lost.
    writeLocal({});
    if (id !== userId) return;
    if (seen !== edits) {
      // The user changed something meanwhile; read again once that is saved.
      queue = queue.then(() => loadAccount(id));
      return;
    }
    update({
      library: { ...remote, ...Object.fromEntries(imported.map((e) => [e.game.slug, e])) },
      loadFailed: false,
      notice: imported.length
        ? `Added ${imported.length} ${imported.length === 1 ? "game" : "games"} saved in this browser to your account.`
        : state.notice,
    });
  } catch {
    if (id === userId && !state.library) update({ loadFailed: true });
  }
}

function switchUser(user: { id: string; email?: string } | null) {
  const id = user?.id ?? null;
  if (state.authReady && id === userId) return;
  userId = id;
  const base = { authReady: true, loadFailed: false, error: null, notice: null };
  if (!user) {
    update({ ...base, email: null, library: readLocal() });
  } else {
    update({ ...base, email: user.email ?? "your account", library: null });
    queue = queue.then(() => loadAccount(user.id));
  }
}

function start() {
  if (started) return;
  started = true;

  window.addEventListener("storage", (event) => {
    if (!userId && state.authReady && (event.key === STORAGE_KEY || event.key === null)) {
      update({ library: readLocal() });
    }
  });

  const client = getSupabase();
  if (!client) {
    switchUser(null);
    return;
  }
  // Deferred: calling Supabase from inside this callback can deadlock its auth lock.
  client.auth.onAuthStateChange((_event, session) => {
    setTimeout(() => switchUser(session?.user ?? null), 0);
  });
  // Picks up changes made on other devices when the tab is shown again.
  document.addEventListener("visibilitychange", () => {
    const id = userId;
    if (id && document.visibilityState === "visible") queue = queue.then(() => loadAccount(id));
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

/** Shows the change at once, then saves it. */
function commit(next: Library, save: (id: string) => Promise<void>) {
  edits += 1;
  update({ library: next, error: null, notice: null });
  const id = userId;
  if (!id) {
    if (!writeLocal(next)) {
      update({ error: "Your browser blocked saving. This change will be lost when you close the tab." });
    }
    return;
  }
  queue = queue.then(async () => {
    try {
      await save(id);
    } catch {
      if (id !== userId) return;
      update({ error: "That change was not saved to your account. Check your connection and try again." });
      await loadAccount(id);
    }
  });
}

const now = () => new Date().toISOString();

function saveEntry(next: Library, slug: string) {
  const entry = next[slug];
  const client = getSupabase();
  commit(next, async (id) => {
    if (client && entry) await upsertEntries(client, id, [entry]);
  });
}

export const libraryActions = {
  setStatus(game: GameSummary, status: LibraryStatus) {
    if (state.library) saveEntry(setStatus(state.library, game, status, now()), game.slug);
  },
  setRating(slug: string, rating: number | null) {
    if (!state.library) return;
    const next = setRating(state.library, slug, rating, now());
    if (next !== state.library) saveEntry(next, slug);
  },
  remove(slug: string) {
    if (!state.library) return;
    const client = getSupabase();
    commit(removeGame(state.library, slug), async (id) => {
      if (client) await deleteEntry(client, id, slug);
    });
  },
  /** Puts back a removed entry exactly as it was. */
  restore(entry: LibraryEntry) {
    const slug = entry.game.slug;
    if (state.library) saveEntry({ ...state.library, [slug]: { ...entry, updatedAt: now() } }, slug);
  },
  retry() {
    const id = userId;
    if (!id) return;
    update({ loadFailed: false });
    queue = queue.then(() => loadAccount(id));
  },
};

export function useLibraryState(): LibraryState {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL);
}

/** `null` means "not available yet" (server render, first paint or still loading). */
export function useLibrary(): Library | null {
  return useLibraryState().library;
}
