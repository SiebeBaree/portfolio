"use client";

import { Slot } from "@/components/stage/Slot";
import { HEADLINE_SIZE, NAME_TYPE } from "@/components/stage/travelers";
import { CHAPTERS } from "@/content/chapters";
import { cn } from "@/lib/cn";

import { PhraseBox } from "./PhraseBox";
import { Roll } from "./Roll";

/**
 * What stands between the name and the box, with the space before it. A
 * chapter without a lead puts nothing there, so its phrase follows the name.
 */
const leadText = (lead?: string) => (lead ? `\u00a0${lead}` : "");
const LEADS = [...new Set(CHAPTERS.map(({ lead }) => leadText(lead)))];
const PHRASES = CHAPTERS.map((chapter) => chapter.phrase);
const TAILS = [...new Set(CHAPTERS.flatMap(({ tail }) => tail ?? []))];

/** Room around a rolling word for its accents, descenders and side bearings. */
const ROLL_CLIP = "[clip-path:inset(-0.08em_-0.06em_-0.24em_-0.1em)]";

type HeadlineProps = {
  chapter: number;
  /** True once the name has landed in its slots. */
  arrived: boolean;
};

/**
 * The sentence every chapter finishes: the name, a lead that can join it to
 * the phrase, the phrase in a box that takes the colour of its chapter and, for
 * a chapter that reads on into its cards, a tail. It is one line on wide
 * screens and name over box on narrow ones, so swapping chapters never
 * changes its height.
 */
export function Headline({ chapter, arrived }: HeadlineProps) {
  const current = CHAPTERS[chapter];
  if (!current) return null;

  return (
    <p
      aria-hidden
      className={cn(
        "flex flex-col items-start gap-y-[0.2em] leading-[1.06] whitespace-nowrap story-row:flex-row story-row:items-baseline story-row:gap-x-[0.28em]",
        HEADLINE_SIZE,
        NAME_TYPE,
      )}
    >
      <span>
        <Slot id="siebe" stop="headline" /> <Slot id="baree" stop="headline" />
        <Roll
          items={LEADS}
          active={arrived ? LEADS.indexOf(leadText(current.lead)) : -1}
          className={ROLL_CLIP}
        />
      </span>
      <span className="flex items-baseline gap-x-[0.28em]">
        <PhraseBox hue={current.hue} shade={current.shade} shown={arrived}>
          <Roll items={PHRASES} active={arrived ? chapter : -1} />
        </PhraseBox>
        <Roll
          items={TAILS}
          active={arrived && current.tail ? TAILS.indexOf(current.tail) : -1}
          className={ROLL_CLIP}
        />
      </span>
    </p>
  );
}
