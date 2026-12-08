"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Post } from "@/lib/content";
import { slugify } from "@/lib/format";
import { PostArchive } from "./post-list";

type Category = { slug: string; label: string; count: number };

const pillSpring = { type: "spring", bounce: 0, duration: 0.35 } as const;

function categoriesOf(posts: Post[]): Category[] {
  const map = new Map<string, Category>();
  for (const p of posts) {
    if (!p.category) continue;
    const slug = slugify(p.category);
    const c = map.get(slug) ?? { slug, label: p.category, count: 0 };
    c.count++;
    map.set(slug, c);
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Category tabs over the year-grouped archive. The choice lives in the URL
 * (?category=bug-bounty) so a filtered view can be linked to.
 */
export function WritingArchive({ posts }: { posts: Post[] }) {
  const categories = categoriesOf(posts);
  // The static shell shows "All"; the URL is read once the page is in the browser.
  return (
    <Suspense fallback={<View posts={posts} categories={categories} active={null} />}>
      <FromUrl posts={posts} categories={categories} />
    </Suspense>
  );
}

function FromUrl({ posts, categories }: { posts: Post[]; categories: Category[] }) {
  const param = useSearchParams().get("category");
  const active = categories.some((c) => c.slug === param) ? param : null;

  function select(slug: string | null) {
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("category", slug);
    else url.searchParams.delete("category");
    // Next keeps useSearchParams in sync with the native History API; no server round trip.
    window.history.replaceState(null, "", url);
  }

  return <View posts={posts} categories={categories} active={active} onSelect={select} />;
}

function View({
  posts,
  categories,
  active,
  onSelect,
}: {
  posts: Post[];
  categories: Category[];
  active: string | null;
  onSelect?: (slug: string | null) => void;
}) {
  const shown = active ? posts.filter((p) => p.category && slugify(p.category) === active) : posts;

  return (
    <>
      {categories.length > 0 && (
        <div
          role="group"
          aria-label="Filter by category"
          className="-mx-5 mb-4 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          <Tab label="All" count={posts.length} active={active === null} onClick={() => onSelect?.(null)} />
          {categories.map((c) => (
            <Tab
              key={c.slug}
              label={c.label}
              count={c.count}
              active={active === c.slug}
              onClick={() => onSelect?.(c.slug)}
            />
          ))}
        </div>
      )}
      <PostArchive posts={shown} />
    </>
  );
}

function Tab({ label, count, active, onClick }: { label: string; count: number; active: boolean; onClick: () => void }) {
  const reduce = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`pressable relative flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[13px] light:duration-200 ${
        active ? "text-fg light:text-white" : "text-fg-2 hover:bg-hover hover:text-fg"
      }`}
    >
      {active && (
        <motion.span
          layoutId="category-pill"
          transition={reduce ? { duration: 0 } : pillSpring}
          className="absolute inset-0 rounded-lg bg-active light:bg-fg light:shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
        />
      )}
      <span className="relative font-[450]">{label}</span>
      <span
        className={`relative nums transition-colors light:duration-200 ${active ? "text-fg-3 light:text-white/60" : "text-fg-3"}`}
      >
        {count}
      </span>
    </button>
  );
}
