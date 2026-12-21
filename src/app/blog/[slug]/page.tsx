import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/blog/BackButton";
import { Prose } from "@/components/blog/Prose";
import { formatDate } from "@/lib/format-date";
import { getPosts } from "@/lib/posts";

type PostPageProps = { params: Promise<{ slug: string }> };

// Only the posts that exist are pages. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

async function findPost({ params }: PostPageProps) {
  const { slug } = await params;
  return getPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata(
  props: PostPageProps,
): Promise<Metadata> {
  const post = await findPost(props);

  return {
    title: `${post.title} | Siebe Barée`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage(props: PostPageProps) {
  const post = await findPost(props);

  return (
    <main className="mx-auto max-w-[43rem] py-[clamp(2rem,7svh,5rem)]">
      <article>
        <div className="flex items-baseline justify-between">
          <BackButton />
          <time dateTime={post.date} className="text-ash">
            {formatDate(post.date)}
          </time>
        </div>
        <h1 className="mt-8 mb-[clamp(2rem,6svh,3.5rem)] text-[clamp(2.25rem,5.4vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.04em]">
          {post.title}
        </h1>
        <Prose markdown={post.body} />
        <BackButton className="mt-[clamp(3rem,9svh,5rem)] inline-block" />
      </article>
    </main>
  );
}
