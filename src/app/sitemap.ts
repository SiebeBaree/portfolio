import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

/** Every page of the site. The blog changes when its newest post does. */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPostSummaries();

  return [
    { url: SITE.url },
    { url: `${SITE.url}/blog`, lastModified: posts[0]?.date },
    ...posts.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
