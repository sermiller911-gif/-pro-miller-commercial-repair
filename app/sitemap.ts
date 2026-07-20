import type { MetadataRoute } from "next";
import { blogPosts } from "./blog/posts";

export const dynamic = "force-static";

const baseUrl = "https://commercial.pro-miller.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: "2026-07-19", changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: "2026-07-19", changeFrequency: "monthly", priority: 0.8 },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.isoDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
