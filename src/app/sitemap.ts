import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

/** Every page of the site. The blog changes when any of its posts does. */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPostSummaries();
  const changed = posts.map((post) => post.updated).toSorted();

  return [
    { url: SITE.url },
    { url: `${SITE.url}/blog`, lastModified: changed.at(-1) },
    ...posts.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: post.updated,
    })),
  ];
}
