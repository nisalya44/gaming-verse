"use client";

import { EmptyState } from "@/components/ui/EmptyState";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-page min-h-[60vh] pt-16">
      <EmptyState title="This page did not load" action={<button type="button" className="btn btn-primary" onClick={reset}>Try again</button>}>
        Something failed while fetching it. Try again, and if it keeps happening, come back in a few minutes.
      </EmptyState>
    </div>
  );
}
