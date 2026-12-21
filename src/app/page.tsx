import type { Metadata } from "next";

import portrait from "@/assets/portrait.webp";
import { Book } from "@/components/blog/Book";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/hero/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Stage } from "@/components/stage/Stage";
import { Story } from "@/components/story/Story";
import { LINKS } from "@/content/links";
import { OPEN_GRAPH, PERSON_ID, SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

/**
 * The load intro as a short clip. Its name carries a version, because apps
 * cache it by address. Messages only takes a full https address.
 */
const SHARE_VIDEO = `${SITE.url}/og/intro-v2.mp4`;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...OPEN_GRAPH,
    title: SITE.title,
    description: SITE.description,
    url: "/",
    // Messages plays the clip in the link bubble, muted and on a loop. Every
    // other app shows opengraph-image.jpg, which is the frame the clip ends on.
    videos: [
      {
        url: SHARE_VIDEO,
        secureUrl: SHARE_VIDEO,
        type: "video/mp4",
        width: 1200,
        height: 630,
      },
    ],
  },
};

/**
 * Tells search engines and AI crawlers that this site is about one person,
 * which names he goes by and which profiles elsewhere are his.
 */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      about: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      alternateName: "Siebe Baree",
      givenName: "Siebe",
      familyName: "Barée",
      url: SITE.url,
      image: SITE.url + portrait.src,
      description: SITE.description,
      jobTitle: "Founder and programmer",
      homeLocation: { "@type": "Country", name: "Belgium" },
      sameAs: [LINKS.x, LINKS.linkedin, LINKS.github],
    },
  ],
};

/** The year in the footer, read once when the page is built. */
const YEAR = new Date().getFullYear();

export default function Home() {
  return (
    <>
      <JsonLd data={STRUCTURED_DATA} />
      <main>
        <Stage>
          <Hero />
          <Story />
        </Stage>
        <Book posts={getPostSummaries()} />
      </main>
      <Footer year={YEAR} />
    </>
  );
}
