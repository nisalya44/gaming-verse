import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

const ALICE = "00000000-0000-0000-0000-00000000000a";
const BOB = "00000000-0000-0000-0000-00000000000b";

// The parts of Supabase the migrations depend on.
const SUPABASE_STUB = `
  create role anon; create role authenticated;
  create schema auth;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable
    as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  insert into auth.users values ('${ALICE}'), ('${BOB}');
`;

const db = new PGlite();

async function as(user: string | null, sql: string) {
  await db.exec(`reset role; select set_config('test.uid', '${user ?? ""}', false); set role ${user ? "authenticated" : "anon"};`);
  return db.query<Record<string, unknown>>(sql);
}

const add = (slug: string, extra = "") =>
  `insert into library_entries (game_slug, status, game${extra && ", user_id"}) values ('${slug}', 'backlog', '{}'${extra && `, '${extra}'`})`;

describe("library schema", () => {
  beforeAll(async () => {
    await db.exec(SUPABASE_STUB);
    for (const file of readdirSync("supabase/migrations").sort()) {
      await db.exec(readFileSync(`supabase/migrations/${file}`, "utf8"));
    }
    await as(ALICE, add("neon-tide"));
  }, 60_000);

  it("shows each user only their own rows", async () => {
    expect((await as(ALICE, "select * from library_entries")).rows).toHaveLength(1);
    expect((await as(BOB, "select * from library_entries")).rows).toHaveLength(0);
    expect((await as(BOB, "select * from library_events")).rows).toHaveLength(0);
  });

  it("blocks writing as or over another user", async () => {
    await expect(as(BOB, add("sunward", ALICE))).rejects.toThrow(/row-level security/);
    expect((await as(BOB, "update library_entries set status = 'dropped' returning *")).rows).toHaveLength(0);
    expect((await as(BOB, "delete from library_entries returning *")).rows).toHaveLength(0);
  });

  it("gives signed-out visitors no access", async () => {
    await expect(as(null, "select * from library_entries")).rejects.toThrow(/permission denied/);
    await expect(as(null, "select * from library_events")).rejects.toThrow(/permission denied/);
  });

  it("rejects bad values", async () => {
    await expect(as(ALICE, "update library_entries set status = 'wishlist'")).rejects.toThrow(/check constraint/);
    await expect(as(ALICE, "update library_entries set rating = 11")).rejects.toThrow(/check constraint/);
  });

  it("records status changes, through upserts too, and nothing else", async () => {
    const upsert = (status: string, rating: string) => `
      insert into library_entries (user_id, game_slug, status, rating, game)
      values ('${ALICE}', 'neon-tide', '${status}', ${rating}, '{}')
      on conflict (user_id, game_slug) do update set status = excluded.status, rating = excluded.rating`;
    await as(ALICE, upsert("completed", "null"));
    await as(ALICE, upsert("completed", "9"));
    const events = await as(ALICE, "select from_status, to_status from library_events order by id");
    expect(events.rows).toEqual([
      { from_status: null, to_status: "backlog" },
      { from_status: "backlog", to_status: "completed" },
    ]);
  });

  it("does not let clients write history", async () => {
    await expect(
      as(ALICE, `insert into library_events (user_id, game_slug, to_status) values ('${ALICE}', 'x', 'completed')`),
    ).rejects.toThrow(/permission denied/);
  });
});
