import type { MetadataRoute } from "next";
import { getCollections } from "@/lib/bookmarks";
import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [all, collections] = await Promise.all([getPosts(), getCollections()]);
  const posts = all.filter((p) => !p.externalUrl);
  return [
    { url: site.url },
    { url: `${site.url}/writing` },
    { url: `${site.url}/work` },
    { url: `${site.url}/acknowledgments` },
    { url: `${site.url}/bookmarks` },
    ...posts.map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.date })),
    ...collections.map((c) => ({ url: `${site.url}/bookmarks/${c.slug}` })),
  ];
}
