"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { links, nav, site } from "@/lib/site";
import { ArrowUpRight, navIcons } from "./icons";
import { LocalTime } from "./local-time";
import { ThemeToggle } from "./theme-toggle";
import { useActiveHref } from "./use-active-href";

// Critically damped: the selection glides to its new home and settles, no bounce.
const pillSpring = { type: "spring", bounce: 0, duration: 0.35 } as const;

export function Sidebar() {
  const isActive = useActiveHref();
  const reduce = useReducedMotion();

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-surface px-3 py-6 lg:flex">
      <Link href="/" className="pressable -mt-2 mb-5 block rounded-lg px-2.5 py-2 hover:bg-active active:scale-[0.98]">
        <div className="text-[15px] leading-5 font-semibold tracking-[-0.01em] text-fg">
          {site.name}
        </div>
        <div className="text-[14px] leading-5 text-fg-3">{site.role}</div>
      </Link>

      <nav aria-label="Main">
        <ul className="space-y-0.5">
          {nav.map((item) => {
            const active = isActive(item.href);
            const Icon = navIcons[item.href];
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`pressable group relative flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[14px] light:duration-200 ${
                    active ? "text-fg light:text-white" : "text-fg-2 hover:bg-hover hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={reduce ? { duration: 0 } : pillSpring}
                      // Light mode gets a solid, high-contrast pill; dark keeps the soft one.
                      className="absolute inset-0 rounded-lg bg-active light:bg-fg light:shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
                    />
                  )}
                  <Icon
                    className={`relative transition-colors light:duration-200 ${
                      active ? "text-fg light:text-white" : "text-fg-3 group-hover:text-fg-2"
                    }`}
                  />
                  <span className={`relative flex-1 font-[450] ${active ? "light:font-medium" : ""}`}>{item.label}</span>
                  <kbd
                    className={`relative grid h-[18px] min-w-[18px] place-items-center rounded-[5px] border font-mono text-[10.5px] leading-none transition-colors light:duration-200 ${
                      active
                        ? "border-line-strong text-fg-2 light:border-transparent light:bg-white/20 light:text-white"
                        : "border-line text-fg-3"
                    }`}
                    title={`Press ${item.shortcut}`}
                  >
                    {item.shortcut}
                  </kbd>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8">
        <h2 className="mb-1.5 px-2.5 text-[12px] font-medium text-fg-3">Online</h2>
        <ul className="space-y-0.5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="pressable group flex h-8 items-center justify-between rounded-lg px-2.5 text-[14px] text-fg-2 hover:bg-hover hover:text-fg"
              >
                <span className="font-[450]">{l.label}</span>
                <ArrowUpRight className="text-fg-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex items-end justify-between pl-2.5">
        <div className="text-[12px] leading-5 text-fg-3">
          <div>{site.location}</div>
          <LocalTime />
        </div>
        <ThemeToggle />
      </div>
    </aside>
  );
}
