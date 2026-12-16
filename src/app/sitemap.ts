import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getBlogs } from "@/lib/api";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/booking`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const posts = await getBlogs();
  for (const post of posts) {
    if (!post?.slug || post.published === false) continue;
    const date = post.date ? new Date(post.date) : undefined;
    pages.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: date && !isNaN(date.getTime()) ? date : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return pages;
}
