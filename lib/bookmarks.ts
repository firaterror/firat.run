import "server-only";

import { cacheLife, cacheTag } from "next/cache";

/**
 * Bookmarks come from Raindrop.io (https://raindrop.io).
 *
 * Save links with the Raindrop browser extension or phone app. A collection
 * shows up on the site only when it's **public** in Raindrop (collection → Share
 * → make public), so private collections never leak here.
 *
 * Token: https://app.raindrop.io/settings/integrations → "Create new app" →
 * open it → "Create test token". Put it in RAINDROP_ACCESS_TOKEN (server-only,
 * never NEXT_PUBLIC_).
 */
const API = "https://api.raindrop.io/rest/v1";
const token = process.env.RAINDROP_ACCESS_TOKEN;

/**
 * Raindrop has no webhooks, so the site checks back on its own: new bookmarks
 * and collections you make public show up within ~15 minutes.
 */
const fresh =
  process.env.NODE_ENV === "development"
    ? { stale: 300, revalidate: 1, expire: 300 } // stays prerenderable; refetches in the background after 1s
    : { stale: 300, revalidate: 900, expire: 86_400 };

/** Raindrop's maximum page size. */
export const PAGE_SIZE = 50;

export type Collection = { id: number; title: string; slug: string; count: number };

export type Bookmark = {
  id: number;
  url: string;
  title: string;
  excerpt: string;
  domain: string;
  cover: string | null;
  created: string; // ISO
};

export type BookmarkPage = { items: Bookmark[]; hasMore: boolean };

type RaindropCollection = { _id: number; title: string; count: number; public?: boolean };
type Raindrop = {
  _id: number;
  link: string;
  title?: string;
  excerpt?: string;
  domain?: string;
  cover?: string;
  created: string;
};

async function raindrop<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Raindrop ${path} responded ${res.status}`);
  return res.json() as Promise<T>;
}

function toSlug(title: string, id: number) {
  const slug = title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || String(id);
}

/** Public root collections, A–Z. */
export async function getCollections(): Promise<Collection[]> {
  "use cache";
  cacheTag("bookmarks");

  if (!token) {
    cacheLife("max");
    return sampleCollections;
  }

  try {
    const { items } = await raindrop<{ items: RaindropCollection[] }>("/collections");
    cacheLife(fresh);
    const seen = new Set<string>();
    return items
      .filter((c) => c.public)
      .map((c) => {
        let slug = toSlug(c.title, c._id);
        if (seen.has(slug)) slug = `${slug}-${c._id}`;
        seen.add(slug);
        return { id: c._id, title: c.title, slug, count: c.count };
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  } catch (error) {
    // Don't take the site down with Raindrop; retry soon instead of caching the miss for hours.
    console.error(error);
    cacheLife("minutes");
    return [];
  }
}

export async function getCollection(slug: string) {
  return (await getCollections()).find((c) => c.slug === slug) ?? null;
}

/**
 * One page of a collection, newest first. Only call this with an id that came
 * from getCollections(), which keeps private collections unreachable.
 */
export async function getBookmarks(collectionId: number, page = 0): Promise<BookmarkPage> {
  "use cache";
  cacheTag("bookmarks");

  if (!token) {
    cacheLife("max");
    const items = sampleBookmarks[collectionId] ?? [];
    return { items: page === 0 ? items : [], hasMore: false };
  }

  try {
    const res = await raindrop<{ items: Raindrop[]; count?: number }>(
      `/raindrops/${collectionId}?sort=-created&perpage=${PAGE_SIZE}&page=${page}`,
    );
    cacheLife(fresh);
    const items = res.items.map(toBookmark);
    const hasMore =
      typeof res.count === "number" ? (page + 1) * PAGE_SIZE < res.count : items.length === PAGE_SIZE;
    return { items, hasMore };
  } catch (error) {
    console.error(error);
    cacheLife("minutes");
    return { items: [], hasMore: false };
  }
}

/** The newest few across every public collection, for the /bookmarks landing. */
export async function getRecentBookmarks(limit = 8): Promise<Bookmark[]> {
  const collections = await getCollections();
  // Reuses the cached first page of each collection.
  const pages = await Promise.all(collections.map((c) => getBookmarks(c.id, 0)));
  return pages
    .flatMap((p) => p.items)
    .sort((a, b) => b.created.localeCompare(a.created))
    .slice(0, limit);
}

function toBookmark(r: Raindrop): Bookmark {
  let domain = r.domain ?? "";
  if (!domain) {
    try {
      domain = new URL(r.link).hostname;
    } catch {}
  }
  return {
    id: r._id,
    url: r.link,
    title: r.title?.trim() || domain || r.link,
    excerpt: r.excerpt?.trim() ?? "",
    domain: domain.replace(/^www\./, ""),
    cover: r.cover?.startsWith("http") ? r.cover : null,
    created: new Date(r.created).toISOString(),
  };
}

/* -------------------------------------------------------------------------
   Shown until RAINDROP_ACCESS_TOKEN is set, so the page can be designed and
   reviewed locally.
   ------------------------------------------------------------------------- */
const sampleCollections: Collection[] = [
  { id: 1, title: "Security", slug: "security", count: 3 },
  { id: 2, title: "Tools", slug: "tools", count: 3 },
  { id: 3, title: "Reading", slug: "reading", count: 2 },
];

const sample = (
  id: number,
  url: string,
  title: string,
  excerpt: string,
  created: string,
): Bookmark => ({ id, url, title, excerpt, domain: new URL(url).hostname.replace(/^www\./, ""), cover: null, created });

const sampleBookmarks: Record<number, Bookmark[]> = {
  1: [
    sample(11, "https://portswigger.net/web-security", "Web Security Academy", "Free, online web security training from the creators of Burp Suite.", "2026-11-20T00:00:00Z"),
    sample(12, "https://cheatsheetseries.owasp.org", "OWASP Cheat Sheet Series", "Concise, practical guidance on specific application security topics.", "2026-10-02T00:00:00Z"),
    sample(13, "https://hackerone.com/hacktivity", "Hacktivity", "Disclosed vulnerability reports from programs on HackerOne.", "2026-08-14T00:00:00Z"),
  ],
  2: [
    sample(21, "https://caido.io", "Caido", "A lightweight web security auditing toolkit.", "2026-11-28T00:00:00Z"),
    sample(22, "https://github.com/projectdiscovery/nuclei", "Nuclei", "Fast, customizable vulnerability scanner powered by a simple YAML-based DSL.", "2026-09-09T00:00:00Z"),
    sample(23, "https://github.com/ffuf/ffuf", "ffuf", "Fast web fuzzer written in Go.", "2026-07-01T00:00:00Z"),
  ],
  3: [
    sample(31, "https://blog.orange.tw", "Orange Tsai", "Research write-ups from one of the sharpest web security researchers around.", "2026-11-02T00:00:00Z"),
    sample(32, "https://portswigger.net/research", "PortSwigger Research", "Request smuggling, cache poisoning and other novel web attack classes.", "2026-06-18T00:00:00Z"),
  ],
};
