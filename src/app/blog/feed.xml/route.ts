import { BOOK } from "@/content/book";
import { LINKS } from "@/content/links";
import { SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

export const dynamic = "force-static";

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** RSS 2.0 feed of every post, newest first, written when the site is built. */
export function GET() {
  const items = getPostSummaries()
    .map((post) => {
      const url = `${SITE.url}/blog/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <author>${LINKS.email} (${escapeXml(SITE.name)})</author>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${BOOK.title} by ${SITE.name}`)}</title>
    <link>${SITE.url}/blog</link>
    <description>${escapeXml(BOOK.about.replaceAll("\u2011", "-"))}</description>
    <language>en</language>
    <atom:link href="${SITE.url}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
