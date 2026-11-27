import type { SupabaseClient } from "@supabase/supabase-js";
import { entryFromRow, entryToRow, type LibraryRow } from "./rows";
import type { Library, LibraryEntry } from "./types";

const TABLE = "library_entries";
const PAGE = 1000;

/** Row-level security limits every query to the signed-in user. */
export async function fetchLibrary(client: SupabaseClient): Promise<Library> {
  const library: Library = {};
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await client
      .from(TABLE)
      .select("game_slug, status, rating, game, added_at, updated_at")
      .order("game_slug")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    for (const row of data as LibraryRow[]) {
      const entry = entryFromRow(row);
      if (entry) library[entry.game.slug] = entry;
    }
    if (data.length < PAGE) return library;
  }
}

export async function upsertEntries(client: SupabaseClient, userId: string, entries: LibraryEntry[]) {
  const { error } = await client
    .from(TABLE)
    .upsert(entries.map((entry) => entryToRow(userId, entry)), { onConflict: "user_id,game_slug" });
  if (error) throw error;
}

export async function deleteEntry(client: SupabaseClient, userId: string, slug: string) {
  const { error } = await client.from(TABLE).delete().eq("user_id", userId).eq("game_slug", slug);
  if (error) throw error;
}
