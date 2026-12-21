/*
 * The pieces of the title that travel across the stage. A traveler and all of
 * its slots must set the same text in the same style, otherwise the traveler
 * would not land exactly on a slot. Keeping both here guarantees that.
 */
export const NAME_TYPE =
  "font-medium tracking-[-0.045em] [word-spacing:0.12em]";

/**
 * Size of the headline. On wide screens the longest sentence has to fit on
 * one line, on narrow ones the name and its lead do.
 */
export const HEADLINE_SIZE =
  "text-[clamp(1.5rem,7.4vw,2.75rem)] story-row:text-[clamp(1.25rem,min(4.3vw,8.5svh),5rem)]";

export const TRAVELERS = {
  question: {
    text: "Who the fuck is",
    className: "font-medium tracking-[-0.035em] [word-spacing:0.1em]",
  },
  siebe: { text: "Siebe", className: NAME_TYPE },
  baree: { text: "Barée", className: NAME_TYPE },
} as const;

export type TravelerId = keyof typeof TRAVELERS;
