/**
 * Structured data for search engines and AI crawlers, as a script tag. The
 * data never holds visitor input, and "<" is escaped so no value can close
 * the tag early.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replaceAll("<", String.raw`\u003c`),
      }}
    />
  );
}
