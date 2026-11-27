import { accountsEnabled } from "@/lib/supabase/client";

const ACCOUNT = { href: "/account", label: "Account", icon: "M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 11c5 0 9 2.700 9 6v1H3v-1c0-3.300 4-6 9-6Z" };

const BASE_ITEMS = [
  { href: "/", label: "Discover", icon: "M12 3 3 10.5V21h6v-6h6v6h6V10.5z" },
  { href: "/browse", label: "Browse", icon: "M10.5 3a7.5 7.5 0 1 0 4.7 13.350l4.700 4.700 1.500-1.500-4.700-4.700A7.500 7.500 0 0 0 10.500 3Zm0 2a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11Z" },
  { href: "/library", label: "Library", icon: "M4 4h4v16H4zM10 4h4v16h-4zM15.500 5l3.900-1 4 15.500-3.900 1z" },
];

export const NAV_ITEMS = accountsEnabled ? [...BASE_ITEMS, ACCOUNT] : BASE_ITEMS;

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);
