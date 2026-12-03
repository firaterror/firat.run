"use client";

import { usePathname } from "next/navigation";

/** "/writing/some-post" → "/writing". Home only matches exactly. */
export function useActiveHref() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
