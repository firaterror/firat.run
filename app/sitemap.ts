import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).filter((p) => !p.externalUrl);
  return [
    { url: site.url },
    { url: `${site.url}/writing` },
    { url: `${site.url}/work` },
    { url: `${site.url}/acknowledgments` },
    ...posts.map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.date })),
  ];
}
