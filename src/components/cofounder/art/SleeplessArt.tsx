"use client";

import { motion } from "motion/react";

import { EASE_IN_OUT, EASE_OUT } from "@/components/stage/timeline";

import { Canvas, type TraitArtProps } from "./Canvas";

const HOURS = Array.from({ length: 12 }, (_, hour) => hour * 30);
const SWEEP = { duration: 2, ease: EASE_IN_OUT };

/** A four-pointed star around a centre. */
function star(x: number, y: number, r: number): string {
  return `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
}

const STARS = [
  { d: star(190, 100, 8), delay: 1.1 },
  { d: star(216, 76, 5), delay: 1.25 },
  { d: star(170, 30, 5), delay: 1.4 },
];

/**
 * A clock running through the night, from ten in the evening to twenty to
 * four, while the moon comes up. The hour hand turns 170 degrees in the time
 * the minute hand takes for five rounds and two thirds.
 */
export function SleeplessArt({ play }: TraitArtProps) {
  return (
    <Canvas play={play}>
      <circle cx="104" cy="106" r="66" fill="currentColor" />
      {HOURS.map((angle) => (
        <rect
          key={angle}
          x="102.5"
          y="48"
          width="3"
          height={angle % 90 === 0 ? 11 : 6}
          rx="1.5"
          fill="var(--hue)"
          transform={`rotate(${angle} 104 106)`}
        />
      ))}
      <motion.rect
        x="100.5"
        y="72"
        width="7"
        height="38"
        rx="3.5"
        fill="var(--hue)"
        style={{ originX: 0.5, originY: 34 / 38 }}
        variants={{ rest: { rotate: 300 }, play: { rotate: 470 } }}
        transition={SWEEP}
      />
      <motion.rect
        x="101.5"
        y="56"
        width="5"
        height="54"
        rx="2.5"
        fill="var(--hue)"
        style={{ originX: 0.5, originY: 50 / 54 }}
        variants={{ rest: { rotate: 0 }, play: { rotate: 2040 } }}
        transition={SWEEP}
      />
      <circle cx="104" cy="106" r="5" fill="var(--hue)" />

      {/* The crescent is a disc with a bite in the card colour. */}
      <motion.g
        variants={{ rest: { y: 30, opacity: 0 }, play: { y: 0, opacity: 1 } }}
        transition={{ duration: 1.3, delay: 0.5, ease: EASE_OUT }}
      >
        <circle cx="198" cy="44" r="21" fill="currentColor" />
        <circle cx="208" cy="37" r="18" fill="var(--hue)" />
      </motion.g>
      {STARS.map(({ d, delay }) => (
        <motion.path
          key={d}
          d={d}
          fill="currentColor"
          variants={{
            rest: { scale: 0, opacity: 0 },
            play: { scale: 1, opacity: 1 },
          }}
          transition={{ duration: 0.6, delay, ease: EASE_OUT }}
        />
      ))}
    </Canvas>
  );
}
