"use client";

import { useState } from "react";
import type { Trailer } from "@/lib/games/types";

/** The YouTube player only loads after a press, which keeps the page light and private. */
export function Trailers({ trailers }: { trailers: Trailer[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  if (trailers.length === 0) {
    return <p className="rounded-xl border border-dashed border-line p-5 text-muted">No trailer is available for this game.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {trailers.map(({ title, youtubeId }) => (
        <li key={youtubeId} className="aspect-video overflow-hidden rounded-xl bg-surface">
          {playing === youtubeId ? (
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" className="size-full cursor-pointer font-bold hover:text-pink" onClick={() => setPlaying(youtubeId)}>
              Play: {title}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
