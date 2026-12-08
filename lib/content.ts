import "server-only";

import { createClient, type EntryFieldTypes } from "contentful";
import { BLOCKS, type Document, MARKS } from "@contentful/rich-text-types";
import { cacheLife, cacheTag } from "next/cache";

/**
 * Content model in Contentful — content type id `post`:
 *   title          Short text   (required)
 *   slug           Short text   (required, unique)
 *   excerpt        Long text
 *   publishedDate  Date & time  (required)
 *   markdown       Long text    (optional; Markdown editor. Used instead of body when filled in)
 *   body           Rich text    (older posts; ignored when markdown is filled in)
 *   externalUrl    Short text   (optional; set it for posts published elsewhere, e.g. Medium)
 *   category       Short text   (optional; e.g. "Bug bounty", "TryHackMe". Becomes a filter tab on /writing)
 */
type PostSkeleton = {
  contentTypeId: "post";
  fields: {
    title: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol;
    excerpt?: EntryFieldTypes.Text;
    publishedDate: EntryFieldTypes.Date;
    markdown?: EntryFieldTypes.Text;
    body?: EntryFieldTypes.RichText;
    externalUrl?: EntryFieldTypes.Symbol;
    category?: EntryFieldTypes.Symbol;
  };
};

export type Post = {
  title: string;
  slug: string;
  excerpt: string;
  date: string; // ISO
  markdown: string | null;
  body: Document | null;
  externalUrl: string | null;
  category: string | null;
  readingMinutes: number;
};

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

export const isContentfulConfigured = Boolean(space && accessToken);

const client = isContentfulConfigured
  ? createClient({
      space: space!,
      accessToken: accessToken!,
      environment: process.env.CONTENTFUL_ENVIRONMENT ?? "master",
    })
  : null;

export async function getPosts(): Promise<Post[]> {
  "use cache";
  // Locally, edits show up on the next refresh (or two). Expire must stay at 5+ minutes,
  // or Next treats the data as uncached and the route stops being prerenderable.
  cacheLife(
    process.env.NODE_ENV === "development"
      ? { stale: 300, revalidate: 1, expire: 300 } // stays prerenderable; refetches in the background after 1s
      : { stale: 300, revalidate: 3600, expire: 86_400 }, // same as the "hours" preset
  );
  cacheTag("posts");

  if (!client) return samplePosts;

  const res = await client.withoutUnresolvableLinks.getEntries<PostSkeleton>({
    content_type: "post",
    order: ["-fields.publishedDate"],
    limit: 200,
  });

  return res.items.map((item) => {
    const f = item.fields;
    // `body` may also have been recreated as a Long text (Markdown) field; accept either shape.
    const raw = f.body as unknown;
    const markdown = (f.markdown as string | undefined)?.trim() || (typeof raw === "string" ? raw.trim() : "") || null;
    const body = !markdown && raw && typeof raw === "object" ? (raw as Document) : null;
    return {
      title: f.title,
      slug: f.slug,
      excerpt: f.excerpt ?? "",
      date: f.publishedDate,
      markdown,
      body,
      externalUrl: f.externalUrl ?? null,
      category: f.category?.trim() || null,
      readingMinutes: readingMinutes(markdown ?? body),
    };
  });
}

export async function getPost(slug: string): Promise<Post | null> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug && !p.externalUrl) ?? null;
}

function plainText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { value?: string; content?: unknown[] };
  if (typeof n.value === "string") return n.value;
  return (n.content ?? []).map(plainText).join(" ");
}

function readingMinutes(content: string | Document | null) {
  const words = (typeof content === "string" ? content : plainText(content)).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

// ---------------------------------------------------------------------------
// Used only when Contentful env vars are missing, so the site runs locally
// before the CMS is set up. Replace with real posts in Contentful.

const p = (text: string, marks: string[] = []) => ({
  nodeType: BLOCKS.PARAGRAPH,
  data: {},
  content: [
    {
      nodeType: "text",
      value: text,
      marks: marks.map((type) => ({ type })),
      data: {},
    },
  ],
});

const h2 = (text: string) => ({
  nodeType: BLOCKS.HEADING_2,
  data: {},
  content: [{ nodeType: "text", value: text, marks: [], data: {} }],
});

const sampleBody = {
  nodeType: BLOCKS.DOCUMENT,
  data: {},
  content: [
    p(
      "This is a sample post. It appears because CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN are not set. Once they are, the site reads posts from Contentful and this page goes away.",
    ),
    h2("How posts are rendered"),
    p(
      "Posts are written in Contentful's rich text editor. Headings get anchor links, links open where they should, and a paragraph formatted entirely as code becomes a code block with a copy button:",
    ),
    p(
      "curl -s https://example.com/api/me \\\n  -H 'Authorization: Bearer <token>'",
      [MARKS.CODE],
    ),
    h2("What goes here"),
    p(
      "Write-ups on vulnerabilities after disclosure, notes from building Sistem, and whatever else is worth writing down.",
    ),
  ],
} as unknown as Document;

const samplePosts: Post[] = [
  {
    title: "Sample post",
    slug: "sample-post",
    excerpt: "A placeholder shown until Contentful is connected.",
    date: "2026-12-01T00:00:00.000Z",
    markdown: null,
    body: sampleBody,
    externalUrl: null,
    category: "Notes",
    readingMinutes: readingMinutes(sampleBody),
  },
];
