"use client";

import { motion, useTransform } from "motion/react";

import { Cross } from "./Cross";
import { useStage } from "./stage-context";

/* Where the four lines lie, as the top left pixel of each. */
const NEAR_X = "left-frame";
const FAR_X = "left-[calc(100%-var(--spacing-frame)-1px)]";
const NEAR_Y = "top-frame-y";
const FAR_Y = "top-[calc(100%-var(--spacing-frame-y)-1px)]";

/**
 * The hairlines the stage is drawn in: one down each side just outside the
 * content and one along the top and the bottom, marked where they cross.
 * While the title opens into the hero each line is drawn from one end, one
 * after the other around the screen, and the marks land once they have met.
 * They stay through the last chapter.
 */
export function Frame() {
  const { intro } = useStage();
  const marks = useTransform(intro, [0.75, 1], [0, 1]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-15">
      <motion.span
        className="absolute inset-x-0 top-frame-y h-px origin-left bg-line"
        style={{ scaleX: intro }}
      />
      <motion.span
        className="absolute inset-y-0 right-frame w-px origin-top bg-line"
        style={{ scaleY: intro }}
      />
      <motion.span
        className="absolute inset-x-0 bottom-frame-y h-px origin-right bg-line"
        style={{ scaleX: intro }}
      />
      <motion.span
        className="absolute inset-y-0 left-frame w-px origin-bottom bg-line"
        style={{ scaleY: intro }}
      />
      <motion.div style={{ opacity: marks }}>
        <Cross className={`${NEAR_Y} ${NEAR_X}`} />
        <Cross className={`${NEAR_Y} ${FAR_X}`} />
        <Cross className={`${FAR_Y} ${NEAR_X}`} />
        <Cross className={`${FAR_Y} ${FAR_X}`} />
      </motion.div>
    </div>
  );
}
