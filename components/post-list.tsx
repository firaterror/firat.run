import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatShortDate, yearOf } from "@/lib/format";
import { ArrowUpRight } from "./icons";

function PostRow({
  post,
  showYear = false,
  showCategory = false,
}: {
  post: Post;
  showYear?: boolean;
  showCategory?: boolean;
}) {
  const inner = (
    <>
      <span className="min-w-0 flex-1 text-[15px] font-[450] text-fg">
        {post.title}
        {post.externalUrl && <ArrowUpRight className="ml-1 inline-block align-[-1px] text-fg-3" />}
        {showCategory && post.category && (
          <span className="ml-2 text-[14px] font-normal whitespace-nowrap text-fg-3">{post.category}</span>
        )}
      </span>
      <time dateTime={post.date} className="nums shrink-0 text-[13px] text-fg-3">
        {showYear ? `${formatShortDate(post.date)}, ${yearOf(post.date)}` : formatShortDate(post.date)}
      </time>
    </>
  );

  const cls =
    "pressable -mx-2.5 flex items-baseline gap-6 rounded-lg px-2.5 py-2 hover:bg-hover active:bg-active";

  return post.externalUrl ? (
    <a href={post.externalUrl} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={`/writing/${post.slug}`} className={cls}>
      {inner}
    </Link>
  );
}

/** Compact list, newest first. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <PostRow post={post} showYear showCategory />
        </li>
      ))}
    </ul>
  );
}

/** Full archive grouped by year, the year sitting in its own column. */
export function PostArchive({ posts }: { posts: Post[] }) {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const y = yearOf(post.date);
    groups.set(y, [...(groups.get(y) ?? []), post]);
  }

  return (
    <div className="border-t border-line">
      {[...groups].map(([year, items]) => (
        <section key={year} className="grid border-b border-line py-3 sm:grid-cols-[5rem_1fr]">
          <h2 className="nums pt-2 pb-1 text-[13px] text-fg-3 sm:pb-0">{year}</h2>
          <ul className="divide-y divide-line">
            {items.map((post) => (
              <li key={post.slug}>
                <PostRow post={post} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
