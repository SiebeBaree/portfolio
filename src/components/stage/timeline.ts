import { cubicBezier } from "motion/react";

import { CHAPTERS } from "@/content/chapters";

/*
 * The scroll script of the pinned stage, in viewport heights. The hero first
 * collapses into the headline, then every chapter holds the stage for its own
 * stretch before the next takes over. Positions past the morph are called the
 * story.
 */
export const MORPH_SCREENS = 0.76;

type Span = { start: number; end: number };

/** Where each chapter starts and ends in the story. */
export const CHAPTER_SPANS: readonly Span[] = CHAPTERS.map((chapter, index) => {
  const start = CHAPTERS.slice(0, index).reduce(
    (screens, earlier) => screens + earlier.screens,
    0,
  );
  return { start, end: start + chapter.screens };
});

/** How long the story is, and the whole script with the morph before it. */
export const STORY_SCREENS = CHAPTER_SPANS.at(-1)?.end ?? 0;
export const TOTAL_SCREENS = MORPH_SCREENS + STORY_SCREENS;

/**
 * Where the page rests on each chapter, in screens from the top of the stage.
 * Past the middle, so a light push moves on while a small scroll back does
 * not flip the card away.
 */
const CHAPTER_STOPS: readonly number[] = CHAPTER_SPANS.map(
  ({ start, end }) => MORPH_SCREENS + start + (end - start) * 0.6,
);

/** Index of the chapter that holds the stage at a story position. */
export function chapterAt(story: number): number {
  const index = CHAPTER_SPANS.findIndex(({ end }) => story < end);
  return index === -1 ? CHAPTERS.length - 1 : index;
}

/**
 * The part of the page a scroll position is in: a chapter index, -1 for the
 * hero before them and CHAPTERS.length for the page below the stage.
 */
export function partAt(screens: number): number {
  if (screens < MORPH_SCREENS) return -1;
  if (screens >= TOTAL_SCREENS) return CHAPTERS.length;
  return chapterAt(screens - MORPH_SCREENS);
}

/**
 * Where the stage stands for a scroll position, given the part the push
 * started in. A push brings on the next chapter right away and after that the
 * stage trails the scroll by one, so running a little too far never skips a
 * chapter. The hero and the page below are never held back.
 */
export function standAt(from: number, screens: number): number {
  const reached = partAt(screens);
  const direction = Math.sign(reached - from);
  if (direction === 0 || !(reached in CHAPTER_STOPS)) return screens;

  const shown = reached === from + direction ? reached : reached - direction;
  return CHAPTER_STOPS[shown] ?? screens;
}

/** Share of the morph the name waits out while the portrait clears its path. */
export const NAME_WAIT = 0.12;

/** Seconds the centred title is held on load before it opens into the hero. */
export const INTRO_HOLD = 0.5;
export const INTRO_DURATION = 1;

/** Fast start, long soft landing. For things answering the visitor. */
export const EASE_OUT = [0.19, 1, 0.22, 1] as const;
/** Slow start and landing. For moves that cross the whole stage. */
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

export const easeInOut = cubicBezier(0.65, 0, 0.35, 1);
