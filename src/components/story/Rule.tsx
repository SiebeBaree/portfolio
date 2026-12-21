"use client";

import { type MotionStyle, motion } from "motion/react";
import type { ReactNode } from "react";

import { Cross } from "@/components/stage/Cross";

type RuleProps = { style?: MotionStyle; children?: ReactNode };

/**
 * A hairline between two rows of the story. It runs across the whole stage
 * and is marked where it crosses the frame, which lies 0.75rem outside the
 * content this sits in. Children are drawn on the line.
 */
export function Rule({ style, children }: RuleProps) {
  return (
    <motion.div aria-hidden className="relative h-px" style={style}>
      <span className="absolute inset-x-[-100vw] inset-y-0 bg-line" />
      {children}
      <Cross className="top-0 -left-3" />
      <Cross className="top-0 left-[calc(100%+0.75rem-1px)]" />
    </motion.div>
  );
}
