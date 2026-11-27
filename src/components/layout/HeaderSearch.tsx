"use client";

import Form from "next/form";
import { usePathname } from "next/navigation";

export function HeaderSearch() {
  // The browse page has its own, fuller search box.
  if (usePathname() === "/browse") return null;
  return (
    <Form action="/browse" role="search" className="hidden w-44 md:block lg:w-72">
      <input type="search" name="q" className="field" placeholder="Search games or studios" aria-label="Search games" />
    </Form>
  );
}
