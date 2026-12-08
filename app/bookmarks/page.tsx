import type { Metadata } from "next";
import { BookmarkGrid } from "@/components/bookmarks/bookmark-grid";
import { CollectionRows } from "@/components/bookmarks/collection-list";
import { PageHeader } from "@/components/ui";
import { getCollections, getRecentBookmarks } from "@/lib/bookmarks";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Tools, research and reading I keep coming back to.",
  alternates: { canonical: "/bookmarks" },
};

export default async function BookmarksPage() {
  const [collections, recent] = await Promise.all([getCollections(), getRecentBookmarks()]);

  return (
    <>
      <PageHeader title="Bookmarks">Tools, research and reading I keep coming back to.</PageHeader>

      <div className="mb-14 lg:hidden">
        <CollectionRows collections={collections} />
      </div>

      {collections.length === 0 && <p className="text-[14px] text-fg-3">Nothing here yet.</p>}

      {recent.length > 0 && (
        <section>
          <h2 className="mb-3 text-[13px] font-medium text-fg-3">Recently saved</h2>
          <BookmarkGrid items={recent} />
        </section>
      )}
    </>
  );
}
