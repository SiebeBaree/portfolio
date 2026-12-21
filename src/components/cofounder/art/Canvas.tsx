"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Passed to every trait illustration. */
export type TraitArtProps = {
  /** True plays the illustration to its end pose, false rewinds it. */
  play: boolean;
};

/**
 * The canvas the trait illustrations are drawn on, in ink and the card
 * colour. It hands "rest" or "play" down to every animated part inside.
 */
export function Canvas({
  play,
  children,
}: TraitArtProps & { children: ReactNode }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 240 200"
      fill="none"
      className="size-full"
      initial="rest"
      animate={play ? "play" : "rest"}
    >
      {children}
    </motion.svg>
  );
}
