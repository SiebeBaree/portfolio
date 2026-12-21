"use client";

import { type MotionValue, clamp, motion, useTransform } from "motion/react";

import { cn } from "@/lib/cn";

import { placeAt } from "./placement";
import { useStage } from "./stage-context";
import { EASE_OUT, NAME_WAIT, easeInOut } from "./timeline";
import { TRAVELERS, type TravelerId } from "./travelers";

type TravelerProps = {
  id: TravelerId;
  /** Seconds to wait before rising into view on load. */
  delay?: number;
  opacity?: MotionValue<number>;
  className?: string;
};

/**
 * A piece of the title that flies between its slots: the centred lockup on
 * load, the hero and the story headline. It is set at its hero size, the
 * largest it gets, and only ever scaled down from there so it stays sharp.
 */
export function Traveler({ id, delay = 0, opacity, className }: TravelerProps) {
  const { intro, morph, layout, ready } = useStage();
  const stops = layout[id];
  const hero = stops?.hero;

  const transform = useTransform<number, string>(
    [intro, morph],
    ([opened, collapsed]) => {
      if (!hero) return "none";
      const departed = clamp(0, 1, (collapsed - NAME_WAIT) / (1 - NAME_WAIT));
      const { x, y, size } = placeAt(
        { ...stops, hero },
        opened,
        easeInOut(departed),
      );
      return `translate3d(${x}px, ${y}px, 0) scale(${size / hero.size})`;
    },
  );

  return (
    <motion.span
      aria-hidden
      className={cn(
        // Above everything else on the stage, so nothing ever covers the name.
        "pointer-events-none absolute top-0 left-0 z-30 origin-top-left leading-none whitespace-nowrap",
        // Masks the rise on load, with room for the accent and descenders.
        "[clip-path:inset(-0.2em_-0.2em_-0.25em_-0.2em)]",
        !ready && "invisible",
        TRAVELERS[id].className,
        className,
      )}
      style={{ transform, opacity, fontSize: hero?.size }}
    >
      <motion.span
        className="block"
        initial={{ y: "135%" }}
        animate={ready ? { y: "0%" } : undefined}
        transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      >
        {TRAVELERS[id].text}
      </motion.span>
    </motion.span>
  );
}
