import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookmarkGrid } from "@/components/bookmarks/bookmark-grid";
import { ArrowLeft } from "@/components/icons";
import { getBookmarks, getCollection, getCollections } from "@/lib/bookmarks";

export async function generateStaticParams() {
  const collections = await getCollections();
  // Cache Components refuses an empty list; a placeholder keeps token-less builds working.
  return collections.length ? collections.map((c) => ({ slug: c.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/bookmarks/[slug]">): Promise<Metadata> {
  const collection = await getCollection((await params).slug);
  if (!collection) return {};
  return {
    title: `${collection.title} · Bookmarks`,
    description: `${collection.count} ${collection.title.toLowerCase()} bookmarks.`,
    alternates: { canonical: `/bookmarks/${collection.slug}` },
  };
}

export default function CollectionPage({ params }: PageProps<"/bookmarks/[slug]">) {
  return (
    <>
      {/* Desktop has the collection column; phones need a way back. */}
      <Link
        href="/bookmarks"
        className="pressable group -ml-1 mb-8 inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-[13px] text-fg-3 hover:text-fg lg:hidden"
      >
        <ArrowLeft className="transition-transform duration-200 ease-out-quint group-hover:-translate-x-0.5" />
        Bookmarks
      </Link>

      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionContent params={params} />
      </Suspense>
    </>
  );
}

async function CollectionContent({ params }: { params: PageProps<"/bookmarks/[slug]">["params"] }) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const { items, hasMore } = await getBookmarks(collection.id, 0);

  return (
    <>
      <header className="mb-12">
        <h1 className="text-[22px] leading-[1.25] font-semibold tracking-[-0.022em] text-balance text-fg">
          {collection.title}
        </h1>
        <p className="mt-2 text-[15px] text-fg-3 nums">
          {collection.count} {collection.count === 1 ? "bookmark" : "bookmarks"}
        </p>
      </header>
      <BookmarkGrid items={items} slug={collection.slug} hasMore={hasMore} />
    </>
  );
}

function CollectionSkeleton() {
  return (
    <div aria-hidden className="animate-pulse motion-reduce:animate-none">
      <div className="mb-12">
        <div className="h-[27px] w-48 rounded-md bg-hover" />
        <div className="mt-3 h-[15px] w-24 rounded bg-hover" />
      </div>
      <div className="@container">
        <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-line">
              <div className="aspect-[1.91/1] bg-hover" />
              <div className="space-y-2 p-4">
                <div className="h-4 w-3/4 rounded bg-hover" />
                <div className="h-3 w-1/3 rounded bg-hover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
