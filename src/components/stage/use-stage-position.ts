import {
  type MotionValue,
  cancelFrame,
  frame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type RefObject, useEffect, useState } from "react";

import { TOTAL_SCREENS, partAt, standAt } from "./timeline";

/** Takes the steps out of wheel scrolling without ever overshooting. */
const SCROLL_SPRING = { stiffness: 400, damping: 40, mass: 1 };

/** Milliseconds without movement after which a push is over. */
const REST = 120;

/** Milliseconds a chapter is on stage before the same scroll may pass it. */
const MIN_STAY = 800;

/** Milliseconds the speed is averaged over, so one uneven frame is no push. */
const SPEED_WINDOW = 100;

/**
 * Milliseconds after mounting in which the browser puts back the scroll of a
 * reloaded page. Too short for a visitor to have scrolled.
 */
const RESTORE = 300;

/**
 * Where the stage is in its script, in screens. The page always scrolls
 * natively and is never held back. Only what the stage shows for it is paced,
 * see standAt, so one push cannot run past a chapter unseen.
 *
 * Once the scroll rests, the page moves to where the stage stands. The stage
 * is pinned, so nobody sees that happen, and every push starts with the same
 * distance to the next chapter.
 */
export function useStagePosition(section: RefObject<HTMLElement | null>): {
  position: MotionValue<number>;
  /** True when the page was reloaded halfway down. */
  restored: boolean;
} {
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const screens = useTransform(scrollYProgress, (p) => p * TOTAL_SCREENS);
  const stand = useMotionValue(0);
  const smoothStand = useSpring(stand, SCROLL_SPRING);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    const mounted = performance.now();
    /** The part of the page the current push started in. */
    let from = partAt(screens.get());
    /** When the part on stage came on and where the scroll was. */
    let arrival = { time: mounted, at: screens.get() };
    let last = arrival;
    /** Screens per millisecond. */
    let speed = 0;
    let restTimer: ReturnType<typeof setTimeout> | undefined;

    function rest() {
      const height = section.current?.offsetHeight ?? 0;
      const distance = stand.get() - screens.get();
      window.scrollBy({
        top: (distance * height) / (TOTAL_SCREENS + 1),
        behavior: "instant",
      });
      from = partAt(stand.get());
    }

    const stop = screens.on("change", (value) => {
      clearTimeout(restTimer);
      cancelFrame(rest);
      const now = performance.now();
      const elapsed = Math.max(1, now - last.time);
      const latest = Math.abs(value - last.at) / elapsed;
      speed += (latest - speed) * (1 - Math.exp(-elapsed / SPEED_WINDOW));
      last = { time: now, at: value };

      // A restored page starts where it was instead of scrolling to it.
      if (now - mounted < RESTORE) {
        from = partAt(value);
        stand.set(value);
        smoothStand.jump(value);
        setRestored(true);
        return;
      }

      // A flick rolling out is always slower than it was on average. A scroll
      // that keeps up its speed is pushed on purpose, so it may move on.
      const shown = partAt(stand.get());
      const stay = now - arrival.time;
      const travelled = Math.abs(value - arrival.at);
      if (stay > MIN_STAY && speed * stay > travelled) from = shown;

      const next = standAt(from, value);
      if (partAt(next) !== shown) arrival = { time: now, at: value };
      stand.set(next);

      // Rest at the end of a frame: if the page was too busy to notice that it
      // is still scrolling, that frame brings the news and cancels this.
      restTimer = setTimeout(() => frame.postRender(rest), REST);
    });

    return () => {
      stop();
      clearTimeout(restTimer);
      cancelFrame(rest);
    };
  }, [section, screens, stand, smoothStand]);

  return { position: useReducedMotion() ? stand : smoothStand, restored };
}
