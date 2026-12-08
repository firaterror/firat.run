"use client";

import { useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import { ArrowUpRight, LinkIcon } from "../icons";

export function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
  const { url, title, excerpt, domain, cover } = bookmark;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,scale] duration-150 hover:border-line-strong active:scale-[0.99]"
    >
      <Cover src={cover} domain={domain} />
      <div className="flex flex-1 flex-col border-t border-line px-4 pt-3.5 pb-4">
        <h3 className="line-clamp-2 text-[15px] leading-[1.35] font-medium tracking-[-0.01em] text-pretty text-fg">
          {title}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-[13px] text-fg-3">
          <LinkIcon className="shrink-0" />
          <span className="truncate">{domain}</span>
          <ArrowUpRight className="ml-auto shrink-0 opacity-0 transition-[opacity,translate] duration-200 ease-out-quint group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100" />
        </div>
        {excerpt && <p className="mt-2 line-clamp-3 text-[14px] leading-[1.55] text-pretty text-fg-2">{excerpt}</p>}
      </div>
    </a>
  );
}

/** The site's preview image, or a quiet placeholder so every card keeps the same shape. */
function Cover({ src, domain }: { src: string | null; domain: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[1.91/1] overflow-hidden bg-hover">
      {src && !failed ? (
        // Covers come from any site on the web, so next/image (which needs an allow-list) doesn't fit here.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.015]"
        />
      ) : (
        <div className="grid size-full place-items-center px-6">
          <span className="truncate text-[13px] font-medium text-fg-3">{domain}</span>
        </div>
      )}
    </div>
  );
}
