import type { Metadata } from "next";
import { LibraryView } from "@/components/library/LibraryView";

export const metadata: Metadata = { title: "Your library" };

export default function LibraryPage() {
  return (
    <div className="container-page min-h-[60vh] pt-10">
      <h1 className="display mb-3 text-4xl sm:text-5xl">Your library</h1>
      <LibraryView />
    </div>
  );
}
