/** How the site introduces Siebe to search engines, share cards and crawlers. */
export const SITE = {
  url: "https://baree.be",
  name: "Siebe Barée",
  title: "Siebe Barée, founder and programmer",
  description:
    "Siebe Barée is a founder and programmer from Belgium. He co-founded Enkryptify and raised $260K for it and built Coinz, a Discord game with 16K daily players at its peak.",
  /** His handle on X, credited on share cards. */
  handle: "@BareeSiebe",
} as const;

/** What every share card says about the site. A page adds its own title and address. */
export const OPEN_GRAPH = {
  type: "website",
  siteName: SITE.name,
  locale: "en_US",
} as const;

/** What structured data calls Siebe, so every page points at the same person. */
export const PERSON_ID = `${SITE.url}/#person`;
