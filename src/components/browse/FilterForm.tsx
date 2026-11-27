"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Facets } from "@/lib/games/provider";
import { SORTS, type SearchQuery } from "@/lib/games/query";
import { PLATFORMS } from "@/lib/games/types";

interface Props {
  query: SearchQuery;
  facets: Facets;
}

type Option = [value: string, label: string];

function Select({ name, label, value, all, options }: { name: string; label: string; value?: string | number; all?: string; options: Option[] }) {
  return (
    <div className="text-sm font-semibold">
      <label htmlFor={`filter-${name}`} className="mb-1 block text-muted">{label}</label>
      <select id={`filter-${name}`} name={name} defaultValue={value ?? ""} className="field">
        {all && <option value="">{all}</option>}
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </div>
  );
}

/** A plain GET form, so it works before scripts load. Results live in the URL. */
export function FilterForm({ query, facets }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const active = [query.genre, query.platform, query.year, query.minRating, query.status].filter(Boolean).length;

  return (
    <form
      action="/browse"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const params = new URLSearchParams();
        for (const [key, value] of new FormData(event.currentTarget)) {
          if (typeof value === "string" && value.trim() && !(key === "sort" && value === "popular")) {
            params.set(key, value.trim());
          }
        }
        const search = params.toString();
        router.push(search ? `/browse?${search}` : "/browse", { scroll: false });
      }}
    >
      <div className="flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query.q}
          className="field"
          placeholder="Title, genre, developer, publisher or platform"
          aria-label="Search games"
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </div>

      <button type="button" className="btn btn-ghost mt-3 md:!hidden" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
        Filters{active > 0 && ` (${active})`}
      </button>

      <div id="filters" className={`mt-3 grid-cols-2 gap-3 md:grid md:grid-cols-3 lg:grid-cols-6 ${open ? "grid" : "hidden"}`}>
        <Select name="genre" label="Genre" all="All genres" value={query.genre} options={facets.genres.map((g) => [g.genre, g.genre])} />
        <Select name="platform" label="Platform" all="All platforms" value={query.platform} options={facets.platforms.map((p) => [p.id, PLATFORMS[p.id].name])} />
        <Select name="year" label="Release year" all="Any year" value={query.year} options={facets.years.map((y) => [String(y), String(y)])} />
        <Select name="rating" label="Rating" all="Any rating" value={query.minRating} options={[["9", "9 and above"], ["8", "8 and above"], ["7", "7 and above"]]} />
        <Select name="status" label="Release status" all="Any status" value={query.status} options={[["released", "Released"], ["upcoming", "Upcoming"]]} />
        <Select name="sort" label="Sort by" value={query.sort} options={Object.entries(SORTS)} />
        <div className="col-span-full flex flex-wrap gap-3">
          <button type="submit" className="btn btn-ghost">Apply filters</button>
          {(active > 0 || query.q) && <Link href="/browse" className="btn text-teal hover:underline">Clear all</Link>}
        </div>
      </div>
    </form>
  );
}
