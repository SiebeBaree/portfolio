import type { MotionValue } from "motion/react";
import { createContext, use } from "react";

import type { Stop, Stops } from "./placement";
import type { TravelerId } from "./travelers";

export type StageLayout = Partial<Record<TravelerId, Stops>>;

export type StageValue = {
  /** 0 to 1 while the centred title opens into the hero on load. */
  intro: MotionValue<number>;
  /** 0 to 1 while scrolling collapses the hero into the headline. */
  morph: MotionValue<number>;
  /** Screens scrolled past the morph. See the chapter spans in timeline.ts. */
  story: MotionValue<number>;
  /** Measured slot positions. Empty until the first measurement. */
  layout: StageLayout;
  /** True once the font has loaded and the slots are measured. */
  ready: boolean;
  /** Registers a slot element and returns the function that removes it. */
  registerSlot: (
    id: TravelerId,
    stop: Stop,
    element: HTMLElement,
  ) => () => void;
};

export const StageContext = createContext<StageValue | null>(null);

export function useStage(): StageValue {
  const stage = use(StageContext);
  if (!stage) throw new Error("useStage must be used inside <Stage>");
  return stage;
}
