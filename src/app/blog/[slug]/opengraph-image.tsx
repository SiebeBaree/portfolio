import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";
import type { CSSProperties } from "react";

import { RACING_LINES } from "@/components/hero/racing-lines";
import { SITE } from "@/content/site";
import { getPosts } from "@/lib/posts";

/*
 * The share card of a post: its title in the look of the hero, with the frame
 * lines, the racing line and the portrait. Drawn once per post when the site
 * is built. The renderer only knows flexbox, inline styles and PNG.
 *
 * pliant-500.ttf is the weight 500 cut of the site font. Its kerning tables are
 * unpacked from their extension format, the only form the renderer can read.
 */

export const alt = `A post by ${SITE.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

const asset = (file: string) =>
  readFile(path.join(process.cwd(), "src/assets/og", file));

const [pliant, cutOut] = await Promise.all([
  asset("pliant-500.ttf"),
  asset("portrait.png"),
]);
const PORTRAIT = `data:image/png;base64,${cutOut.toString("base64")}`;

const CHALK = "#f3f2ee";
const LINE = "rgba(255, 255, 255, 0.16)";
/** How far the frame lines lie from the sides, and from the top and bottom. */
const FRAME = { x: 44, y: 34 };

/** Steps down so the longest titles still fit beside the portrait. */
function titleSize(title: string) {
  if (title.length <= 24) return 100;
  return title.length <= 40 ? 80 : 66;
}

/** The mark where two frame lines cross. */
function Cross({ left, top }: { left: number; top: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: left - 6,
        top: top - 6,
        width: 13,
        height: 13,
        display: "flex",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 6,
          width: 13,
          height: 1,
          background: CHALK,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 6,
          top: 0,
          width: 1,
          height: 13,
          background: CHALK,
        }}
      />
    </div>
  );
}

/**
 * Sets a line word by word. Pliant's own space is very narrow and the renderer
 * has no word-spacing, so the gap between words is set here.
 */
function Words({ text, style }: { text: string; style: CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexWrap: "wrap",
        columnGap: "0.23em",
        ...style,
      }}
    >
      {text.split(" ").map((word, index) => (
        // The words never reorder and a title can repeat one.
        // oxlint-disable-next-line react/no-array-index-key
        <span key={index}>{word}</span>
      ))}
    </div>
  );
}

type ImageProps = { params: Promise<{ slug: string }> };

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;
  const post = getPosts().find((candidate) => candidate.slug === slug);
  const title = post?.title ?? SITE.name;
  const far = { x: size.width - FRAME.x - 1, y: size.height - FRAME.y - 1 };

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#000",
        color: CHALK,
        fontFamily: "Pliant",
      }}
    >
      <svg
        width={size.width}
        height={size.height}
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        fill="none"
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        {RACING_LINES.map((line) => (
          <path key={line.d} {...line} stroke="#5a9cff" />
        ))}
      </svg>

      {[FRAME.y, far.y].map((top) => (
        <div
          key={top}
          style={{
            position: "absolute",
            left: 0,
            top,
            width: "100%",
            height: 1,
            background: LINE,
          }}
        />
      ))}
      {[FRAME.x, far.x].map((left) => (
        <div
          key={left}
          style={{
            position: "absolute",
            left,
            top: 0,
            width: 1,
            height: "100%",
            background: LINE,
          }}
        />
      ))}

      {/* The portrait stands on the bottom frame line. The renderer needs a plain img. */}
      {/* oxlint-disable-next-line next/no-img-element */}
      <img
        alt=""
        src={PORTRAIT}
        height={560}
        style={{ position: "absolute", right: -150, bottom: FRAME.y + 1 }}
      />

      {[FRAME.y, far.y].flatMap((top) =>
        [FRAME.x, far.x].map((left) => (
          <Cross key={`${left}:${top}`} left={left} top={top} />
        )),
      )}

      <Words
        text={title}
        style={{
          left: 84,
          top: 80,
          width: 640,
          fontSize: titleSize(title),
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
        }}
      />
      <Words text={SITE.name} style={{ left: 84, bottom: 76, fontSize: 36 }} />
    </div>,
    { ...size, fonts: [{ name: "Pliant", data: pliant, weight: 500 }] },
  );
}
