"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLibraryState } from "@/lib/library/store";
import { accountsEnabled, getSupabase } from "@/lib/supabase/client";
import { signInErrorMessage } from "./messages";

export function AccountPanel() {
  const { email, authReady, library } = useLibraryState();
  const [address, setAddress] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // An expired or reused email link returns here with the reason after the "#".
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const code = params.get("error_code");
    if (!code) return;
    // Read once from the address bar, which only exists in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setError(signInErrorMessage({ code }));
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  if (!accountsEnabled) return <p className="text-muted">Accounts are not set up on this deployment.</p>;
  if (!authReady) return <div className="skeleton h-40" role="status" aria-label="Checking sign-in" />;

  if (email) {
    const count = library ? Object.keys(library).length : null;
    return (
      <div className="space-y-4">
        <p>Signed in as <strong>{email}</strong></p>
        {count !== null && <p className="text-muted">{count} {count === 1 ? "game" : "games"} in your library.</p>}
        <div className="flex flex-wrap gap-3">
          <Link href="/library" className="btn btn-primary">Open library</Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setSentTo(null);
              void getSupabase()?.auth.signOut();
            }}
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const client = getSupabase();
    if (!client) return;
    setBusy(true);
    setError(null);
    const target = address.trim();
    const { error: failure } = await client.auth.signInWithOtp({
      email: target,
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setBusy(false);
    if (failure) setError(signInErrorMessage(failure));
    else setSentTo(target);
  }

  return (
    <div className="space-y-4">
      {sentTo ? (
        <div role="status" className="space-y-3">
          <p>Check <strong>{sentTo}</strong> for a sign-in link. Open it in this browser or any other.</p>
          <button type="button" className="btn btn-ghost" onClick={() => setSentTo(null)}>Use a different email</button>
        </div>
      ) : (
        <form onSubmit={send} className="space-y-3">
          <label htmlFor="email" className="block text-sm font-semibold">Email address</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? "Sending…" : "Email me a sign-in link"}
          </button>
          <p className="text-sm text-muted">No password needed. A new account is created the first time.</p>
        </form>
      )}
      {error && <p role="alert" className="text-coral">{error}</p>}
    </div>
  );
}
