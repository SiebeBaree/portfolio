"use client";

import { motion, useMotionValueEvent, useTransform } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { SocialLinks } from "@/components/SocialLinks";
import { Slot } from "@/components/stage/Slot";
import { useStage } from "@/components/stage/stage-context";
import { Traveler } from "@/components/stage/Traveler";

import { Portrait } from "./Portrait";
import { RacingLine } from "./RacingLine";

export function Hero() {
  const { intro, morph } = useStage();
  // The hero's own furniture leaves early in the morph.
  const leaving = useTransform(morph, (value) => Math.max(0, 1 - value * 4));
  const opacity = useTransform(() => intro.get() * leaving.get());
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(opacity, "change", (value) => setVisible(value > 0.5));

  return (
    <div className="absolute inset-0 overflow-hidden">
      <h1 className="sr-only">Who the fuck is Siebe Barée</h1>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(0.5rem,1.2vw,1.25rem)]">
        <Slot
          id="question"
          stop="intro"
          className="text-[clamp(1.5rem,4.4vw,4.5rem)]"
        />
        <div className="flex gap-[0.2em] text-[min(15vw,19svh)] wide:text-[min(10vw,19svh)]">
          <Slot id="siebe" stop="intro" />
          <Slot id="baree" stop="intro" />
        </div>
      </div>

      {/* The question only belongs to the load: it leaves over the top. */}
      <div className="absolute inset-x-0 bottom-full flex justify-center pb-4">
        <Slot
          id="question"
          stop="hero"
          className="text-[clamp(1.5rem,4.4vw,4.5rem)]"
        />
      </div>
      <div className="absolute inset-x-0 top-[17svh] flex justify-center gap-[.2em] text-[min(16.6vw,11svh)] wide:top-[39svh] wide:justify-between wide:px-edge wide:text-[min(12vw,24svh)]">
        <Slot id="siebe" stop="hero" />
        <Slot id="baree" stop="hero" />
      </div>
      <motion.div
        className="absolute inset-x-[-46%] top-[19%] h-[54%] text-[#5a9cff] wide:inset-0 wide:h-full"
        style={{ opacity: leaving }}
      >
        <RacingLine className="size-full" draw={intro} />
      </motion.div>
      <Portrait />
      <Traveler id="question" />
      <Traveler id="siebe" delay={0.08} />
      <Traveler id="baree" delay={0.14} />

      <motion.div inert={!visible} style={{ opacity }} className="hero-links">
        <div className="absolute inset-x-edge bottom-[calc(var(--spacing-frame-y)+1.25rem)] flex flex-col items-center gap-[2.4svh] text-center text-[clamp(0.9375rem,4.2vw,1.0625rem)] leading-[1.25] tracking-[-.01em] text-chalk/60 wide:flex-row wide:items-end wide:justify-between wide:text-left wide:text-[clamp(1rem,1.4vw,1.5rem)]">
          <div>
            Ex-founder of <span className="text-sky/80">Enkryptify.</span>
            <br />
            We raised $260K.
            <Link
              className="group mt-[1.4svh] hidden w-fit items-center gap-[.35em] font-medium transition-colors hover:text-chalk wide:flex"
              href="#work"
            >
              Read more
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="size-[.72em] fill-none stroke-current stroke-[1.75] transition-transform duration-300 ease-out-expo group-hover:translate-y-[.15em]"
              >
                <path d="M8 1.5v12.5M2.5 8.5 8 14l5.5-5.5" />
              </svg>
            </Link>
          </div>
          <div className="flex flex-col items-center gap-[1svh] wide:items-end wide:gap-[1.4svh]">
            Follow my next build
            <SocialLinks />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
