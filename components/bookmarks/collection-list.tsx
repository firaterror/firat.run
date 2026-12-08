"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import type { Collection } from "@/lib/bookmarks";

const pillSpring = { type: "spring", bounce: 0, duration: 0.35 } as const;

/** Desktop: the second column. Same selection language as the sidebar. */
export function CollectionColumn({ collections }: { collections: Collection[] }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <ul className="space-y-0.5">
      {collections.map((c) => {
        const href = `/bookmarks/${c.slug}`;
        const active = pathname === href;
        return (
          <li key={c.id}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`pressable relative block rounded-lg px-2.5 py-2 active:scale-[0.99] light:duration-200 ${
                active ? "text-fg light:text-white" : "text-fg-2 hover:bg-hover hover:text-fg"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="collection-pill"
                  transition={reduce ? { duration: 0 } : pillSpring}
                  className="absolute inset-0 rounded-lg bg-active light:bg-fg light:shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
                />
              )}
              <span className="relative block text-[14px] leading-5 font-[450] light:font-medium">{c.title}</span>
              <span
                className={`relative block text-[13px] leading-5 transition-colors light:duration-200 nums ${
                  active ? "text-fg-2 light:text-white/65" : "text-fg-3"
                }`}
              >
                {c.count} {c.count === 1 ? "bookmark" : "bookmarks"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Mobile: a plain list on the /bookmarks page itself. */
export function CollectionRows({ collections }: { collections: Collection[] }) {
  return (
    <ul className="border-t border-line">
      {collections.map((c) => (
        <li key={c.id} className="border-b border-line">
          <Link
            href={`/bookmarks/${c.slug}`}
            className="flex items-center justify-between gap-4 py-3 transition-colors active:bg-hover"
          >
            <span className="text-[15px] font-[450] text-fg">{c.title}</span>
            <span className="flex items-center gap-2 text-[13px] text-fg-3 nums">
              {c.count}
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden>
                <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
