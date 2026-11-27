"use client";

import Link from "next/link";
import { libraryActions, useLibraryState } from "@/lib/library/store";
import { accountsEnabled } from "@/lib/supabase/client";

/** Says where the library is being saved, and reports problems. */
export function SaveStatus() {
  const { email, error, notice } = useLibraryState();
  return (
    <p className="text-sm text-muted" role="status">
      {error ? (
        <span className="text-coral">{error}</span>
      ) : notice ? (
        notice
      ) : email ? (
        `Saved to your account (${email}).`
      ) : accountsEnabled ? (
        <>
          Saved in this browser only.{" "}
          <Link href="/account" className="font-semibold text-teal underline underline-offset-4">Sign in</Link> to keep it
          across devices.
        </>
      ) : (
        "Saved in this browser only."
      )}
    </p>
  );
}

export function LibraryLoadError() {
  return (
    <div role="alert" className="rounded-2xl border border-line bg-surface/80 p-5">
      <p>Your library could not be loaded. Check your connection and try again.</p>
      <button type="button" className="btn btn-primary mt-3" onClick={libraryActions.retry}>Try again</button>
    </div>
  );
}
