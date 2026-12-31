import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/blog/BackButton";
import { PostList } from "@/components/blog/PostList";
import { Prose } from "@/components/blog/Prose";
import { JsonLd } from "@/components/JsonLd";
import { OPEN_GRAPH, PERSON_ID, SITE } from "@/content/site";
import { formatDate } from "@/lib/format-date";
import { getNextPosts, getPosts } from "@/lib/posts";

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
    title: `${post.searchTitle} | Siebe Barée`,
    description: post.description,
    authors: [{ name: SITE.name, url: SITE.url }],
    alternates: {
      canonical: `/blog/${post.slug}`,
      types: { "application/rss+xml": "/blog/feed.xml" },
    },
    openGraph: {
      ...OPEN_GRAPH,
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [SITE.url],
    },
  };
}

export default async function PostPage(props: PostPageProps) {
  const post = await findPost(props);
  const url = `${SITE.url}/blog/${post.slug}`;

  return (
    <main className="mx-auto max-w-[43rem] py-[clamp(2rem,7svh,5rem)]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated,
          image: `${url}/opengraph-image`,
          url,
          mainEntityOfPage: url,
          author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: SITE.name,
            url: SITE.url,
          },
        }}
      />
      <article>
        <div className="flex items-baseline justify-between">
          <BackButton />
          <p className="text-ash">
            {post.updated !== post.date && "Updated "}
            <time dateTime={post.updated}>{formatDate(post.updated)}</time>
          </p>
        </div>
        <h1 className="mt-8 mb-[clamp(2rem,6svh,3.5rem)] text-[clamp(2.25rem,5.4vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.04em]">
          {post.title}
        </h1>
        <Prose markdown={post.body} />
        <BackButton className="mt-[clamp(3rem,9svh,5rem)] inline-block" />
      </article>
      <section aria-label="Read next" className="mt-[clamp(3rem,9svh,5rem)]">
        <PostList posts={getNextPosts(post.slug)} />
      </section>
    </main>
  );
}
