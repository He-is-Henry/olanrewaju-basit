import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllPosts, getAllTags } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: site.url, lastModified: new Date() },
    { url: `${site.url}/blog`, lastModified: posts[0] ? new Date(posts[0].updated ?? posts[0].date) : new Date() },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
    })),
    ...getAllTags().map((t) => ({ url: `${site.url}/blog/tag/${t.slug}` })),
  ];
}
