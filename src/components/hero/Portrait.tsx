"use client";

import { motion, useTransform } from "motion/react";
import Image from "next/image";

import portrait from "@/assets/portrait.webp";
import { useStage } from "@/components/stage/stage-context";

/**
 * The cut-out portrait. On wide screens it stands on the bottom line of the
 * frame, which is also the edge it rises from on load and sinks behind when
 * the hero collapses.
 */
export function Portrait() {
  const { intro, morph } = useStage();
  const y = useTransform(
    () => `${(1 - intro.get()) * 100 + Math.min(1, morph.get() / 0.6) * 40}%`,
  );
  const opacity = useTransform(morph, [0.2, 0.6], [1, 0]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[22%] overflow-hidden wide:bottom-frame-y">
      <motion.div
        className="absolute inset-x-0 bottom-0 flex h-[min(52svh,108vw)] justify-center mask-b-from-70% wide:h-[min(82svh,48vw)] wide:mask-b-to-140%"
        style={{ y, opacity }}
      >
        <Image
          src={portrait}
          alt=""
          preload
          sizes="(min-aspect-ratio: 5/4) 60vw, 110vw"
          className="h-full w-auto max-w-none shrink-0 contrast-110 grayscale"
        />
      </motion.div>
    </div>
  );
}
