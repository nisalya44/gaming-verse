# Architecture and roadmap

## Stack
Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, Archivo (self-hosted). Deploy target: Vercel.

## Layout

```
src/
  app/            routes: /, /browse, /games/[slug], /library, /account
  components/
    layout/       header, search, navigation, footer
    home/         homepage sections
    game/         cards, shelves, detail-page parts
    browse/       filter form
    library/      library list and controls
    account/      sign-in
    ui/           small shared pieces
  lib/
    games/        types, GameProvider interface, filtering, sample data
    library/      library rules, storage, sync, recommendations
    supabase/     browser client
supabase/migrations/  database schema
public/sample-art/  generated placeholder artwork
tests/              unit tests
```

## Decisions
- **One data seam.** Pages call the `GameProvider` interface (`src/lib/games/provider.ts`). `src/lib/games/index.ts` picks the implementation and is server-only.
- **Server first.** Client components are used only where there is interaction or browser storage.
- **Library behind a store.** Components use `useLibraryState` and `libraryActions`. The rules are pure functions in `reducer.ts`.
- **URL is the search state,** so searches can be shared and bookmarked.
- **Design tokens** live in `src/app/globals.css`.

## Data provider: IGDB (chosen, not yet integrated)

Checked 27 November 2026. Re-check before integrating.

| | IGDB | RAWG |
|---|---|---|
| Free use | Non-commercial; 4 requests/second, 8 open at once | 20,000 requests/month; pricing page says non-commercial, terms allow some commercial use |
| Video | `videos` data in the API | Videos listed under the paid Business plan |
| Popularity | `popularity_primitives`, updated daily | Ratings and player counts |
| Auth | Twitch client credentials (2FA required), server-side only | API key |
| Caching | FAQ encourages storing data | Terms do not address it |

Sources: https://api-docs.igdb.com/ , https://rawg.io/apidocs , https://rawg.io/tos_api

IGDB integration notes:
- Keep the client secret and token on the server. Never use a `NEXT_PUBLIC_` name for them.
- Cache responses and queue requests to stay within the rate limit.
- Add `images.igdb.com` to `next.config.ts`.
- Show visible attribution to IGDB.com.
- Contact IGDB before any commercial use.
- Switch `facets`, `candidates` and `search` to server-side queries with pagination; the sample versions load everything.

## Accounts and database (Supabase)

Sign-in is by emailed link, so there are no passwords to store or reset. Sign-in state lives in the browser and every query is limited by row-level security.

| Table | Contents | Access |
|---|---|---|
| `library_entries` | status, score, dates and a copy of the game's card details | owner: read and write |
| `library_events` | status changes, written by a database trigger | owner: read only |

Signed out, the library is in browser storage. On sign-in, entries the account lacks (or holds older copies of) are uploaded and the browser copy is cleared. Changes show at once and are saved in order; a failed save is reported and the stored state is reloaded.

Planned with live data: a `games` cache keyed by IGDB id. `profiles` can follow if display names are needed.

## Roadmap
1. **Foundation** (done): design system, navigation, home, browse, details, browser library, sample data.
2. **Live data:** IGDB provider, caching, pagination, real artwork and trailers.
3. **Accounts** (done): sign-in, synced library, activity history.
4. **Dashboard:** totals by status, average score, activity chart, recently updated.
5. **Launch:** end-to-end tests, accessibility audit, SEO, performance, Vercel.

## Known limitations
- The trailer player has not been exercised: sample games have no trailers.
- An unknown game address shows the "not found" page but returns HTTP 200, because the page streams behind its loading skeleton.
- Library entries store a copy of the game's card details, which can go stale until live data refreshes them.
- The same account edited on two devices at once keeps the last save.
- Sync was tested against a simulated Supabase API, and the access rules against the real database. A real email sign-in has not been tried.
