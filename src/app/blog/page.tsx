import type { Metadata } from "next";

import { PostList } from "@/components/blog/PostList";
import { RacingLine } from "@/components/hero/RacingLine";
import { BOOK } from "@/content/book";
import { getPostSummaries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog by Siebe Barée",
  description:
    "Siebe Barée on building startups, coding with AI and working as a software engineer in Belgium.",
  alternates: { canonical: "/blog" },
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
