import { mixNumber } from "motion/react";

/** The three layouts a traveler can rest in. */
export type Stop = "intro" | "hero" | "headline";

/** Top left corner and font size of a slot, in pixels relative to the stage. */
export type Placement = { x: number; y: number; size: number };

export type Stops = Partial<Record<Stop, Placement>>;

function mix(from: Placement, to: Placement, progress: number): Placement {
  return {
    x: mixNumber(from.x, to.x, progress),
    y: mixNumber(from.y, to.y, progress),
    size: mixNumber(from.size, to.size, progress),
  };
}

/**
 * Where a traveler is for a given intro (0 centred title, 1 hero) and morph
 * (0 hero, 1 story headline). A traveler without an intro or headline slot simply
 * stays at its hero slot for that part.
 */
export function placeAt(
  stops: Stops & { hero: Placement },
  intro: number,
  morph: number,
): Placement {
  const opened = stops.intro ? mix(stops.intro, stops.hero, intro) : stops.hero;
  return stops.headline ? mix(opened, stops.headline, morph) : opened;
}
