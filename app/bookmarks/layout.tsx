import { CollectionColumn } from "@/components/bookmarks/collection-list";
import { getCollections } from "@/lib/bookmarks";

export default async function BookmarksLayout({ children }: LayoutProps<"/bookmarks">) {
  const collections = await getCollections();

  return (
    <div className="lg:flex">
      {/* Second column on desktop. On smaller screens the list lives on /bookmarks itself. */}
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 overflow-y-auto border-r border-line px-3 py-6 lg:block">
        <h2 className="mb-5 px-2.5 text-[15px] leading-5 font-semibold tracking-[-0.01em] text-fg">
          Bookmarks
        </h2>
        <nav aria-label="Collections">
          <CollectionColumn collections={collections} />
        </nav>
      </aside>
      <main className="min-w-0 flex-1 px-5 pt-8 pb-28 sm:px-8 lg:px-10 lg:pt-24">
        <div className="mx-auto max-w-[1200px]">{children}</div>
      </main>
    </div>
  );
}
