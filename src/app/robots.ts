import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

/** Every crawler may read every page, the ones that train and answer too. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
