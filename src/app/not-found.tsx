import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="container-page min-h-[60vh] pt-16">
      <EmptyState title="Page not found" action={<Link href="/browse" className="btn btn-primary">Browse games</Link>}>
        The address may be wrong, or the game is not in the catalogue.
      </EmptyState>
    </div>
  );
}
