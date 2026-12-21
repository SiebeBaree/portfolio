"use client";

import { motion } from "motion/react";
import { useId } from "react";

import { EASE_IN_OUT, EASE_OUT } from "@/components/stage/timeline";

import { Canvas, type TraitArtProps } from "./Canvas";

/** Centre and tilt of the orbit, and the two halves of its ellipse. */
const ORBIT = "translate(104 106) rotate(-20)";
const BEHIND = "M96 0A96 30 0 0 0 -96 0";
const IN_FRONT = "M-96 0A96 30 0 0 0 96 0";

const DRAWN = {
  rest: { pathLength: 0, opacity: 0 },
  play: { pathLength: 1, opacity: 1 },
};
const draw = (delay: number) => ({ duration: 0.9, delay, ease: EASE_IN_OUT });

/**
 * A globe with something already in orbit around it. The globe opens up,
 * then the orbit is drawn from behind it, round the front and back out to
 * the satellite.
 */
export function GlobalArt({ play }: TraitArtProps) {
  const globe = useId();
  return (
    <Canvas play={play}>
      <defs>
        <clipPath id={globe}>
          <circle cx="104" cy="106" r="66" />
        </clipPath>
      </defs>

      <g strokeWidth="5" strokeLinecap="round">
        {/* The far half of the orbit, which the globe then covers. */}
        <motion.path
          d={BEHIND}
          transform={ORBIT}
          stroke="currentColor"
          variants={DRAWN}
          transition={draw(0.3)}
        />
        <circle cx="104" cy="106" r="66" fill="currentColor" />

        <g clipPath={`url(#${globe})`} stroke="var(--hue)" strokeWidth="3.5">
          <path d="M38 106H170M104 40V172M48 70H160M48 142H160" />
          <motion.ellipse
            cx="104"
            cy="106"
            ry="66"
            variants={{ rest: { rx: 6 }, play: { rx: 36 } }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
          />
        </g>

        {/* Ink where the near half is off the globe, card colour across it. */}
        <motion.path
          d={IN_FRONT}
          transform={ORBIT}
          stroke="currentColor"
          variants={DRAWN}
          transition={draw(0.9)}
        />
        <g clipPath={`url(#${globe})`}>
          <motion.path
            d={IN_FRONT}
            transform={ORBIT}
            stroke="var(--hue)"
            strokeWidth="9"
            variants={DRAWN}
            transition={draw(0.9)}
          />
          <motion.path
            d={IN_FRONT}
            transform={ORBIT}
            stroke="currentColor"
            variants={DRAWN}
            transition={draw(0.9)}
          />
        </g>
      </g>
      <motion.circle
        cx="194.2"
        cy="73.2"
        r="11"
        fill="currentColor"
        variants={{
          rest: { scale: 0, opacity: 0 },
          play: { scale: 1, opacity: 1 },
        }}
        transition={{ duration: 0.5, delay: 1.7, ease: EASE_OUT }}
      />
    </Canvas>
  );
}
