"use client";

import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useState } from "react";

import { useStage } from "@/components/stage/stage-context";
import { STORY_SCREENS } from "@/components/stage/timeline";
import { useChapter } from "@/components/stage/use-chapter";
import { CHAPTERS } from "@/content/chapters";
import type { PostSummary } from "@/lib/posts";

import { Deck } from "./Deck";
import { Headline } from "./Headline";
import { Rule } from "./Rule";

const SUMMARY = CHAPTERS.map(
  ({ lead, phrase }) =>
    `${["Siebe Barée", lead, phrase].filter(Boolean).join(" ")}.`,
).join(" ");

export function Story({ posts }: { posts: readonly PostSummary[] }) {
  const { morph, story } = useStage();
  const chapter = useChapter();
  const [arrived, setArrived] = useState(false);
  useMotionValueEvent(morph, "change", (value) => setArrived(value > 0.95));

  const ruleOpacity = useTransform(morph, [0.6, 1], [0, 1]);
  const deckOpacity = useTransform(morph, [0.25, 0.55], [0, 1]);
  const deckY = useTransform(morph, [0.26, 1], ["85svh", "0svh"]);
  const progress = useTransform(story, [0, STORY_SCREENS], [0, 1]);

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center px-edge">
      <div className="w-full">
        <h2 className="sr-only">{SUMMARY}</h2>
        <Rule style={{ opacity: ruleOpacity }} />
        <div className="py-[min(1.6svh,1rem)]">
          <Headline chapter={chapter} arrived={arrived} />
        </div>
        <Rule style={{ opacity: ruleOpacity }}>
          <motion.span
            className="absolute -inset-x-3 inset-y-0 origin-left bg-chalk"
            style={{ scaleX: progress }}
          />
        </Rule>
        <motion.div
          className="relative z-20 my-3 h-[min(68svh,55rem)]"
          style={{
            y: deckY,
            opacity: deckOpacity,
            pointerEvents: arrived ? "auto" : "none",
          }}
        >
          <Deck posts={posts} active={chapter} live={arrived} />
        </motion.div>
        <Rule style={{ y: deckY }} />
      </div>
    </div>
  );
}
