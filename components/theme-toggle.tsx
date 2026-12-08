"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#0c0c0d", light: "#fbfbfa" };

/** Runs in <head> before first paint, so a saved light theme never flashes dark. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"){document.documentElement.setAttribute("data-theme","light");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${THEME_COLOR.light}")}}catch(e){}})()`;

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

// The <html> attribute is the source of truth; React just subscribes to it.
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getSnapshot = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
const getServerSnapshot = (): Theme => "dark";

const Sun = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
  </svg>
);

const Moon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />
  </svg>
);

/**
 * Sun | Moon, with the current theme sitting in a filled square.
 * Selection is driven by the `light:` variant, not React state, so the head
 * script has it right on first paint and nothing jumps at hydration.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // React's dev-mode remount resets <html> attributes; put the saved theme back. No-op in production.
  useLayoutEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "light") apply("light");
  }, []);

  function choose(next: Theme) {
    if (next === theme) return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    // Cross-fade the page (and slide the pill) where supported; otherwise CSS transitions do the work.
    if (document.startViewTransition) document.startViewTransition(() => apply(next));
    else apply(next);
  }

  const option = "pressable relative grid size-8 place-items-center rounded-lg";

  return (
    <div role="group" aria-label="Theme" className={`relative flex items-center gap-1 ${className}`}>
      <span aria-hidden className="theme-pill absolute top-0 left-0 size-8 translate-x-9 rounded-lg bg-active light:translate-x-0" />
      <button
        type="button"
        onClick={() => choose("light")}
        aria-label="Light"
        aria-pressed={theme === "light"}
        title="Light"
        className={`${option} text-fg-3 hover:text-fg-2 light:text-fg light:hover:text-fg`}
      >
        <Sun />
      </button>
      <button
        type="button"
        onClick={() => choose("dark")}
        aria-label="Dark"
        aria-pressed={theme === "dark"}
        title="Dark"
        className={`${option} text-fg light:text-fg-3 light:hover:text-fg-2`}
      >
        <Moon />
      </button>
    </div>
  );
}
