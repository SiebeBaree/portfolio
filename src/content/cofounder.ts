/**
 * What Siebe looks for in a co-founder, one card each. Every text finishes
 * the headline above it: "... is looking for a co-founder who <text>".
 */
export const TRAITS = [
  { id: "sleepless", text: "loses sleep because they're still working" },
  { id: "global", text: "thinks global. Even Europe is too small" },
  { id: "people", text: "is as good with people as I am with computers" },
] as const;

/** Said once under the cards, next to the ways to reach him. */
export const PITCH =
  "Building a company is the most important thing in my life and I'm looking for someone who can share that with me.";

export type TraitId = (typeof TRAITS)[number]["id"];
