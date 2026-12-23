"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { Book } from "@/components/blog/Book";
import { Cofounder } from "@/components/cofounder/Cofounder";
import { EASE_OUT } from "@/components/stage/timeline";
import { COFOUNDER_INDEX, WRITING_INDEX } from "@/content/chapters";
import { ROLES } from "@/content/roles";
import type { PostSummary } from "@/lib/posts";

import { RoleCard } from "./RoleCard";

const WIPE = { duration: 0.72, ease: EASE_OUT };

/** How far a layer's content trails the edge that wipes over it. */
const DEPTH = { covered: "-10%", shown: "0%", waiting: "16%" } as const;

type DeckProps = {
  posts: readonly PostSummary[];
  /** Index of the chapter on stage. */
  active: number;
  /** False while the deck is still sliding in, which keeps it untouchable. */
  live: boolean;
};

/**
 * One frame that never moves, with a layer per chapter stacked inside it: a
 * card for every role, the co-founder card and the book of posts. Moving on
 * wipes the next layer up over the current one and reversing the scroll wipes
 * it away.
 */
export function Deck({ posts, active, live }: DeckProps) {
  return (
    <div className="relative isolate size-full">
      {ROLES.map((role, index) => (
        <Layer key={role.id} index={index} top={active} live={live}>
          <RoleCard role={role} />
        </Layer>
      ))}
      <Layer index={COFOUNDER_INDEX} top={active} live={live}>
        <Cofounder active={active === COFOUNDER_INDEX} />
      </Layer>
      <Layer index={WRITING_INDEX} top={active} live={live}>
        <Book posts={posts} />
      </Layer>
    </div>
  );
}

type LayerProps = {
  index: number;
  /** Index of the layer currently on top. */
  top: number;
  live: boolean;
  children: ReactNode;
};

function Layer({ index, top, live, children }: LayerProps) {
  const transition = useReducedMotion() ? { duration: 0 } : WIPE;
  const depth = index < top ? "covered" : index === top ? "shown" : "waiting";

  return (
    <motion.article
      inert={!(live && depth === "shown")}
      className="absolute inset-0"
      initial={false}
      animate={{
        clipPath: index <= top ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
        // A covered layer would show as a hairline at the edge of the one on
        // top, so it hides once the wipe over it has finished.
        visibility: depth === "covered" ? "hidden" : "visible",
      }}
      transition={transition}
    >
      <motion.div
        className="size-full"
        initial={false}
        animate={{ y: DEPTH[depth] }}
        transition={transition}
      >
        {children}
      </motion.div>
    </motion.article>
  );
}
