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
 *   body           Rich text
 *   externalUrl    Short text   (optional; set it for posts published elsewhere, e.g. Medium)
 */
type PostSkeleton = {
  contentTypeId: "post";
  fields: {
    title: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol;
    excerpt?: EntryFieldTypes.Text;
    publishedDate: EntryFieldTypes.Date;
    body?: EntryFieldTypes.RichText;
    externalUrl?: EntryFieldTypes.Symbol;
  };
};

export type Post = {
  title: string;
  slug: string;
  excerpt: string;
  date: string; // ISO
  body: Document | null;
  externalUrl: string | null;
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
  cacheLife("hours");
  cacheTag("posts");

  if (!client) return samplePosts;

  const res = await client.withoutUnresolvableLinks.getEntries<PostSkeleton>({
    content_type: "post",
    order: ["-fields.publishedDate"],
    limit: 200,
  });

  return res.items.map((item) => {
    const f = item.fields;
    const body = (f.body as Document | undefined) ?? null;
    return {
      title: f.title,
      slug: f.slug,
      excerpt: f.excerpt ?? "",
      date: f.publishedDate,
      body,
      externalUrl: f.externalUrl ?? null,
      readingMinutes: readingMinutes(body),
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

function readingMinutes(doc: Document | null) {
  const words = plainText(doc).split(/\s+/).filter(Boolean).length;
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
    body: sampleBody,
    externalUrl: null,
    readingMinutes: readingMinutes(sampleBody),
  },
];
