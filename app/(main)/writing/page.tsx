import type { Metadata } from "next";
import { RssIcon } from "@/components/icons";
import { External, PageHeader } from "@/components/ui";
import { WritingArchive } from "@/components/writing-archive";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Security write-ups and notes from building software.",
};

export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHeader title="Writing">
        Security write-ups after disclosure, and notes from building software.
      </PageHeader>

      <WritingArchive posts={posts} />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[13px] text-fg-3">
        <span>
          Earlier write-ups are on{" "}
          <External href="https://medium.com/@fiirat">InfoSec Write-ups</External>
        </span>
        <a href="/writing/feed.xml" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
          <RssIcon />
          RSS
        </a>
      </div>
    </>
  );
}
