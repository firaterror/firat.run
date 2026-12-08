"use client";

import { useState, useTransition } from "react";
import { loadMoreBookmarks } from "@/app/bookmarks/actions";
import type { Bookmark } from "@/lib/bookmarks";
import { BookmarkCard } from "./bookmark-card";

export function BookmarkGrid({
  items,
  slug,
  hasMore: initialHasMore = false,
}: {
  items: Bookmark[];
  /** Set to enable "Load more" for this collection. */
  slug?: string;
  hasMore?: boolean;
}) {
  const [extra, setExtra] = useState<Bookmark[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  const seen = new Set(items.map((b) => b.id));
  const all = [...items, ...extra.filter((b) => !seen.has(b.id))];

  function loadMore() {
    if (!slug) return;
    setError(false);
    startTransition(async () => {
      try {
        const next = await loadMoreBookmarks(slug, page + 1);
        setExtra((prev) => [...prev, ...next.items]);
        setPage((p) => p + 1);
        setHasMore(next.hasMore);
      } catch {
        setError(true);
      }
    });
  }

  if (all.length === 0) return <p className="text-[14px] text-fg-3">Nothing saved here yet.</p>;

  return (
    <div className="@container">
      <ul className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {all.map((b) => (
          <li key={b.id} className="flex">
            <BookmarkCard bookmark={b} />
          </li>
        ))}
      </ul>

      {slug && hasMore && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={loadMore}
            disabled={pending}
            className="pressable h-9 rounded-lg border border-line px-4 text-[14px] text-fg-2 hover:bg-hover hover:text-fg disabled:text-fg-3"
          >
            {pending ? "Loading…" : "Load more"}
          </button>
          {error && <p className="text-[13px] text-fg-3">Couldn’t load more. Try again.</p>}
        </div>
      )}
    </div>
  );
}
