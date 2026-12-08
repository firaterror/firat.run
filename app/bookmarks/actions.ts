"use server";

import { getBookmarks, getCollection, type BookmarkPage } from "@/lib/bookmarks";

/**
 * "Load more" on a collection page. Server functions are public endpoints, so
 * this takes a slug, never a raw Raindrop id: only public collections resolve.
 */
export async function loadMoreBookmarks(slug: string, page: number): Promise<BookmarkPage> {
  if (typeof slug !== "string" || !Number.isInteger(page) || page < 1 || page > 1000) {
    return { items: [], hasMore: false };
  }
  const collection = await getCollection(slug);
  if (!collection) return { items: [], hasMore: false };
  return getBookmarks(collection.id, page);
}
