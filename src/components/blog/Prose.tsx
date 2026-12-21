import Markdown, { type Components } from "react-markdown";

/** How every piece of a post's markdown is set. */
const COMPONENTS: Components = {
  h2: ({ children }) => (
    <h2 className="mt-[2.4em] mb-[0.7em] text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12] font-medium tracking-[-0.03em] text-chalk">
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="my-[1.15em]">{children}</p>,
  ul: ({ children }) => (
    <ul className="my-[1.15em] list-disc space-y-2 pl-[1.2em] marker:text-ash">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-[1.15em] list-decimal space-y-2 pl-[1.4em] marker:text-ash">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-[1.6em] border-l-2 border-sky pl-[1.1em] text-[1.15em] leading-[1.5] text-chalk">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-medium text-chalk">{children}</strong>
  ),
  // A link to another website opens in a new tab, a page of this site does not.
  a: ({ href, children }) => (
    <a
      href={href}
      {...(href?.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
      className="text-chalk underline decoration-sky/50 underline-offset-4 transition-colors hover:decoration-sky"
    >
      {children}
    </a>
  ),
};

/** The text of a post. */
export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="text-[clamp(1.125rem,1.4vw,1.25rem)] leading-[1.7] text-chalk/75">
      <Markdown components={COMPONENTS}>{markdown}</Markdown>
    </div>
  );
}
