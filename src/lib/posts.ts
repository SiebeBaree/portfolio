import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const DIRECTORY = path.join(process.cwd(), "src/content/blog");

export type Post = {
  slug: string;
  title: string;
  /** What search results call it. The title, unless the post sets its own. */
  searchTitle: string;
  description: string;
  /** The day it was published, as YYYY-MM-DD. */
  date: string;
  /** The last day its text changed. The publish date, unless the post sets it. */
  updated: string;
  /** The markdown, without the frontmatter and the title heading. */
  body: string;
};

/** What lists need of a post. */
export type PostSummary = Omit<Post, "body" | "searchTitle">;

/** Reads a post file: `key: value` lines between --- lines, then markdown. */
function readPost(file: string): Post {
  const source = readFileSync(path.join(DIRECTORY, file), "utf8");
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${file} has no frontmatter`);
  const [, head = "", markdown = ""] = match;

  const fields = new Map(
    head.split("\n").map((line) => {
      const colon = line.indexOf(":");
      const value = line.slice(colon + 1).trim();
      return [line.slice(0, colon).trim(), value.replace(/^"(.*)"$/, "$1")];
    }),
  );
  const field = (name: string): string => {
    const value = fields.get(name);
    if (!value) throw new Error(`${file} is missing "${name}"`);
    return value;
  };

  return {
    slug: field("slug"),
    title: field("title"),
    searchTitle: fields.get("searchTitle") ?? field("title"),
    description: field("description"),
    date: field("date"),
    updated: fields.get("updated") ?? field("date"),
    // Every post opens with its title as a heading. The page sets that itself.
    body: markdown.replace(/^\s*# .*\n/, ""),
  };
}

/** Every post, newest first. */
export function getPosts(): Post[] {
  return readdirSync(DIRECTORY)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .toSorted((a, b) => b.date.localeCompare(a.date));
}

export function getPostSummaries(): PostSummary[] {
  return getPosts().map(({ slug, title, description, date, updated }) => ({
    slug,
    title,
    description,
    date,
    updated,
  }));
}

/**
 * What to read after a post: the two that came before it, going round to the
 * newest at the end. That way every post has others linking to it.
 */
export function getNextPosts(slug: string): PostSummary[] {
  const posts = getPostSummaries();
  const index = posts.findIndex((post) => post.slug === slug);
  return [...posts, ...posts].slice(index + 1, index + 3);
}
