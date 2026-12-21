import type { Metadata } from "next";

import { PostList } from "@/components/blog/PostList";
import { RacingLine } from "@/components/hero/RacingLine";
import { BOOK } from "@/content/book";
import { OPEN_GRAPH, SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

const TITLE = "Blog by Siebe Barée";
const DESCRIPTION =
  "Siebe Barée on building startups, coding with AI and working as a software engineer in Belgium.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    ...OPEN_GRAPH,
    title: TITLE,
    description: DESCRIPTION,
    url: "/blog",
    // Setting openGraph here drops the image the home page gets from its file.
    images: [
      { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: SITE.name },
    ],
  },
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
};

export default function BlogPage() {
  return (
    <main className="pb-20">
      <div className="flex items-center justify-between gap-6 py-[clamp(3rem,7vw,6rem)]">
        <h1 className="shrink-0 text-[clamp(3.2rem,10vw,8rem)] leading-none font-medium tracking-[-.06em]">
          {BOOK.title}
        </h1>
        <RacingLine className="hidden h-[clamp(5rem,12vw,10rem)] min-w-0 flex-1 text-sky sm:block" />
      </div>
      <PostList posts={getPostSummaries()} />
    </main>
  );
}
