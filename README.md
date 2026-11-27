# tv-verse
Tv_Verse is an all-in-one video game discovery and tracking platform that brings the gaming world into one place. Discover new titles, explore game information, manage your personal gaming library, track your progress, and stay up to date with upcoming releases — all through one seamless experience.

## VicePlay (working name)

**All game data and artwork are invented samples.** Live game data and the dashboard are not built yet.

### Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |

### Accounts (Supabase)

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`) in `.env.local` and in Vercel, then redeploy. Without them the app runs with a browser-only library.

In the Supabase dashboard:

1. **Authentication > URL Configuration:** set *Site URL* to your live address and add `https://YOUR-SITE/account` and `http://localhost:3000/account` to *Redirect URLs*.
2. **Email:** the built-in sender only reaches members of your Supabase organization and is rate limited. Set up custom SMTP before inviting anyone else.

The database schema is in `supabase/migrations/`. It is already applied to the project this app was set up with.

### What works now

- Home page: featured games, trending, popular, top rated, anticipated, release timeline, recent, genres, platforms and library-based picks
- Browse: search by title, genre, developer, publisher or platform, with filters kept in the URL
- Game pages: details, image gallery, similar games and library controls
- Library: Backlog, Currently Playing, Completed and Dropped, with personal scores
- Accounts: email sign-in links; the library syncs across devices and browser entries are imported on first sign-in

To rename the product, edit `src/lib/site.ts` (the storage key in `src/lib/library/local.ts` can stay).

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design and roadmap.
