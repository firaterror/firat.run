import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "@/components/icons";
import { Markdown } from "@/components/markdown";
import { RichText } from "@/components/rich-text";
import { getPost, getPosts } from "@/lib/content";
import { formatLongDate, slugify } from "@/lib/format";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const posts = (await getPosts()).filter((p) => !p.externalUrl);
  // Cache Components refuses an empty list; a placeholder keeps empty CMS builds working.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

// The back link is shared by every post, so it ships in the prefetched shell and
// appears the instant a post is clicked. The post itself streams in behind it.
export default function PostPage({ params }: PageProps<"/writing/[slug]">) {
  return (
    <article>
      <Link
        href="/writing"
        className="pressable group -ml-1 inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 text-[13px] text-fg-3 hover:text-fg"
      >
        <ArrowLeft className="transition-transform duration-200 ease-out-quint group-hover:-translate-x-0.5" />
        Writing
      </Link>

      <Suspense fallback={<PostSkeleton />}>
        <Post params={params} />
      </Suspense>
    </article>
  );
}

/** Same footprint as the real header and first paragraph, so nothing jumps when it arrives. */
function PostSkeleton() {
  return (
    <div aria-hidden className="animate-pulse motion-reduce:animate-none">
      <div className="mt-8 mb-10">
        <div className="h-[31px] w-3/5 rounded-md bg-hover" />
        <div className="mt-[18px] h-[13px] w-40 rounded bg-hover" />
      </div>
      <div className="space-y-3">
        <div className="h-3.5 w-full rounded bg-hover" />
        <div className="h-3.5 w-[94%] rounded bg-hover" />
        <div className="h-3.5 w-[70%] rounded bg-hover" />
      </div>
    </div>
  );
}

async function Post({ params }: { params: PageProps<"/writing/[slug]">["params"] }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <header className="mt-8 mb-10">
        <h1 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-fg">
          {post.title}
        </h1>
        <p className="nums mt-3 text-[13px] text-fg-3">
          <time dateTime={post.date}>{formatLongDate(post.date)}</time>
          <span className="px-1.5">·</span>
          {post.readingMinutes} min read
          {post.category && (
            <>
              <span className="px-1.5">·</span>
              <Link
                href={`/writing?category=${slugify(post.category)}`}
                className="transition-colors hover:text-fg"
              >
                {post.category}
              </Link>
            </>
          )}
        </p>
      </header>

      {post.markdown ? <Markdown source={post.markdown} /> : post.body && <RichText document={post.body} />}

      <footer className="mt-16 flex items-center justify-between border-t border-line pt-6 text-[13px] text-fg-3">
        <Link href="/writing" className="transition-colors hover:text-fg">
          All writing
        </Link>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`}
          className="transition-colors hover:text-fg"
        >
          Reply by email
        </a>
      </footer>
    </>
  );
}
