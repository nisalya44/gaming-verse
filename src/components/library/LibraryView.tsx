"use client";

import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { libraryActions, useLibraryState } from "@/lib/library/store";
import { STATUSES, STATUS_IDS, type LibraryEntry, type LibraryStatus } from "@/lib/library/types";
import { LibraryRow } from "./LibraryRow";
import { LibraryLoadError, SaveStatus } from "./LibraryStatus";

type Tab = "all" | LibraryStatus;

export function LibraryView() {
  const { library, loadFailed } = useLibraryState();
  const [tab, setTab] = useState<Tab>("all");
  const [removed, setRemoved] = useState<LibraryEntry | null>(null);

  if (loadFailed && !library) return <LibraryLoadError />;
  if (!library) return <div className="skeleton h-80" role="status" aria-label="Loading your library" />;

  const entries = Object.values(library).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const shown = tab === "all" ? entries : entries.filter((e) => e.status === tab);
  const tabs: [Tab, string, number][] = [
    ["all", "All", entries.length],
    ...STATUS_IDS.map((id): [Tab, string, number] => [id, STATUSES[id].label, entries.filter((e) => e.status === id).length]),
  ];

  const undo = () => {
    if (!removed) return;
    libraryActions.restore(removed);
    setRemoved(null);
  };

  return (
    <>
      <div className="mb-5"><SaveStatus /></div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {tabs.map(([id, label, n]) => (
          <button key={id} type="button" className="btn btn-ghost" aria-pressed={tab === id} onClick={() => setTab(id)}>
            {label} <span className="tabular-nums opacity-70">{n}</span>
          </button>
        ))}
      </div>

      <div role="status" className="mt-4 min-h-11">
        {removed && (
          <p className="flex flex-wrap items-center gap-3 text-sm">
            Removed {removed.game.title}.
            <button type="button" className="btn btn-ghost" onClick={undo}>Undo</button>
          </p>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title={tab === "all" ? "Your library is empty" : `Nothing in ${STATUSES[tab].label}`}
          action={<Link href="/browse" className="btn btn-primary">Browse games</Link>}
        >
          {tab === "all" ? "Open any game and choose a status to start tracking it." : `${STATUSES[tab].hint} appear here.`}
        </EmptyState>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {shown.map((entry) => (
            <LibraryRow key={entry.game.slug} entry={entry} onRemoved={setRemoved} />
          ))}
        </ul>
      )}
    </>
  );
}
