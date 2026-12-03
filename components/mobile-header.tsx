"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links, nav, site } from "@/lib/site";
import { ArrowUpRight, navIcons } from "./icons";
import { ThemeToggle } from "./theme-toggle";
import { useActiveHref } from "./use-active-href";

const spring = { type: "spring", bounce: 0, duration: 0.3 } as const;

export function MobileHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = useActiveHref();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close whenever the route changes (React-recommended "adjust state on prop change").
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Hairline appears only once content actually slides under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header
      className={`material sticky top-0 z-40 border-b transition-colors duration-200 lg:hidden ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[640px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="pressable -mx-1 rounded-md px-1 text-[15px] font-semibold tracking-[-0.01em]">
          {site.name}
        </Link>

        <div className="-mr-2 flex items-center gap-1">
          <ThemeToggle className="size-9" />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="pressable flex h-9 items-center gap-2 rounded-lg px-2 text-[14px] text-fg-2 hover:bg-hover hover:text-fg"
          >
            Menu
            <span aria-hidden className="relative block h-3 w-3.5">
              <span
                className="absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out-quint"
                style={{ top: 2, transform: open ? "translateY(3.25px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out-quint"
                style={{ bottom: 2, transform: open ? "translateY(-3.25px) rotate(-45deg)" : "none" }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            // Grows out of the Menu button, and shrinks back into it.
            style={{ transformOrigin: "top right" }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: "blur(6px)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: "blur(6px)" }}
            transition={reduce ? { duration: 0.15 } : spring}
            className="absolute top-[52px] right-3 w-60 rounded-2xl border border-line bg-bg p-1.5 shadow-[0_12px_40px_-8px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.06)] sm:right-6"
          >
            <nav aria-label="Main">
              {nav.map((item) => {
                const Icon = navIcons[item.href];
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`pressable flex h-10 items-center gap-3 rounded-[10px] px-3 text-[15px] ${
                      active ? "bg-active text-fg" : "text-fg-2 active:bg-hover"
                    }`}
                  >
                    <Icon className={active ? "text-fg" : "text-fg-3"} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mx-3 my-1.5 h-px bg-line" />
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="pressable flex h-10 items-center justify-between rounded-[10px] px-3 text-[15px] text-fg-2 active:bg-hover"
              >
                {l.label}
                <ArrowUpRight className="text-fg-3" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
