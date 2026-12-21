import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const DIRECTORY = path.join(process.cwd(), "src/content/blog");

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** The day it was published, as YYYY-MM-DD. */
  date: string;
  /** The markdown, without the frontmatter and the title heading. */
  body: string;
};

/** What lists need of a post: everything but its text. */
export type PostSummary = Omit<Post, "body">;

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
    description: field("description"),
    date: field("date"),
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
  return getPosts().map(({ slug, title, description, date }) => ({
    slug,
    title,
    description,
    date,
  }));
}
