import Image from "next/image";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/** How every piece of a post's markdown is set. */
const COMPONENTS: Components = {
  h2: ({ children }) => (
    <h2 className="mt-[2.4em] mb-[0.7em] text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12] font-medium tracking-[-0.03em] text-chalk">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-[2em] mb-[0.6em] text-[1.2em] leading-[1.25] font-medium tracking-[-0.02em] text-chalk">
      {children}
    </h3>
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
  // Code between words. A block resets this in "pre" below.
  code: ({ children }) => (
    <code className="bg-white/10 px-[0.3em] py-[0.1em] font-mono text-[0.85em] text-chalk [word-spacing:0]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-[1.6em] overflow-x-auto border border-line p-5 leading-[1.6] [&>code]:bg-transparent [&>code]:p-0">
      {children}
    </pre>
  ),
  // The files live in public/. The size only holds the space until the image
  // is in, after that it keeps its own shape.
  img: ({ src, alt = "" }) =>
    typeof src === "string" && (
      <Image
        src={src}
        alt={alt}
        width={1376}
        height={774}
        sizes="(min-width: 46rem) 43rem, 100vw"
        className="my-[1.6em] h-auto w-full"
      />
    ),
  // A table wider than the column scrolls on its own.
  table: ({ children }) => (
    <div className="my-[1.6em] overflow-x-auto">
      <table className="w-full text-left text-[0.9em] leading-normal">
        {children}
      </table>
    </div>
  ),
  th: ({ children, style }) => (
    <th
      style={style}
      className="border-b border-line py-3 pr-6 font-medium text-chalk last:pr-0"
    >
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td
      style={style}
      className="border-b border-line py-3 pr-6 align-top last:pr-0"
    >
      {children}
    </td>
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
      <Markdown components={COMPONENTS} remarkPlugins={[remarkGfm]}>
        {markdown}
      </Markdown>
    </div>
  );
}
