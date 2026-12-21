import Link from "next/link";

import { formatDate } from "@/lib/format-date";
import type { PostSummary } from "@/lib/posts";

type PostListProps = {
  posts: readonly PostSummary[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ul className="flex flex-col">
      {posts.map((post) => (
        <li key={post.slug} className="border-t border-line last:border-b">
          <Link
            href={`/blog/${post.slug}`}
            className="group grid content-center gap-x-10 gap-y-1.5 py-[clamp(1.5rem,3.6svh,2.5rem)] md:grid-cols-[1fr_auto] md:items-center"
          >
            <div className="transition-transform duration-300 ease-out-expo group-hover:translate-x-2 motion-reduce:transition-none">
              <h2 className="text-[clamp(1.25rem,2.5vw,2.375rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                {post.title}
              </h2>
              <p className="mt-2 max-w-[46rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-normal text-ash">
                {post.description}
              </p>
            </div>
            <time
              dateTime={post.date}
              className="text-[0.9375rem] text-ash transition-colors duration-300 group-hover:text-sky"
            >
              {formatDate(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
