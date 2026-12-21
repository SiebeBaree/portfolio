"use client";

import { motion } from "motion/react";

import { EASE_OUT } from "@/components/stage/timeline";

import { Canvas, type TraitArtProps } from "./Canvas";

const SLIDE = { duration: 1.1, ease: EASE_OUT };
const DOTS = [143, 165, 187];

/**
 * A terminal and a speech bubble meeting halfway: the prompt gets its line
 * typed and the bubble answers.
 */
export function PeopleArt({ play }: TraitArtProps) {
  return (
    <Canvas play={play}>
      <motion.g
        variants={{ rest: { x: -18 }, play: { x: 0 } }}
        transition={SLIDE}
      >
        <rect
          x="22"
          y="30"
          width="138"
          height="108"
          rx="16"
          fill="currentColor"
        />
        <path
          d="M44 66l15 13-15 13"
          stroke="var(--hue)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.rect
          x="70"
          y="88"
          width="40"
          height="5.5"
          rx="2.75"
          fill="var(--hue)"
          style={{ originX: 0 }}
          variants={{ rest: { scaleX: 0 }, play: { scaleX: 1 } }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE_OUT }}
        />
      </motion.g>

      <motion.g
        variants={{
          rest: { x: 18, opacity: 0 },
          play: { x: 0, opacity: 1 },
        }}
        transition={{ ...SLIDE, delay: 0.25 }}
      >
        <path
          d="M128 92H202a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16h-4l2 18-22-18H128a16 16 0 0 1-16-16v-32a16 16 0 0 1 16-16Z"
          fill="var(--hue)"
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        {DOTS.map((x, index) => (
          <motion.circle
            key={x}
            cx={x}
            cy="124"
            r="5.5"
            fill="currentColor"
            variants={{ rest: { scale: 0 }, play: { scale: 1 } }}
            transition={{
              duration: 0.45,
              delay: 0.9 + index * 0.14,
              ease: EASE_OUT,
            }}
          />
        ))}
      </motion.g>
    </Canvas>
  );
}
