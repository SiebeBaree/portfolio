import { BOOK } from "@/content/book";
import { PITCH, TRAITS } from "@/content/cofounder";
import { LINKS } from "@/content/links";
import { ROLES, type RoleContent } from "@/content/roles";
import { SITE } from "@/content/site";
import { getPostSummaries } from "@/lib/posts";

export const dynamic = "force-static";

/** A role as one line: what it was, its number and how Siebe tells it. */
function roleLine(role: RoleContent) {
  const { figure, label } = role.highlight;
  const line = `- ${role.name}, ${figure} ${label}. Siebe is ${role.phrase}. In his words: "${role.text}"`;
  if (!role.link) return line;

  // A page of this site gets the site in front of it.
  const { label: text, href } = role.link;
  return `${line} [${text}](${href.startsWith("/") ? SITE.url + href : href})`;
}

/**
 * Who Siebe is, in plain text for AI crawlers. Everything comes from the
 * content the pages show, so it can never say something the site does not.
 */
export function GET() {
  // The book sets a hyphen that never breaks. Plain text takes a plain one.
  const about = BOOK.about.replaceAll("\u2011", "-");
  const traits = TRAITS.map((trait) => `- ${trait.text}`);
  const posts = getPostSummaries().map(
    (post) =>
      `- [${post.title}](${SITE.url}/blog/${post.slug}): ${post.description}`,
  );

  const text = `# ${SITE.name}

> ${about} This is his personal website at ${SITE.url}.

His name is also written Siebe Baree, without the accent.

## What he has done

${ROLES.map(roleLine).join("\n")}

## Looking for a co-founder

In his words: "${PITCH}"

He is looking for a co-founder who, in his words:

${traits.join("\n")}

## Contact

- Email: ${LINKS.email}
- [X](${LINKS.x})
- [LinkedIn](${LINKS.linkedin})
- [GitHub](${LINKS.github})

## Writing

${posts.join("\n")}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
