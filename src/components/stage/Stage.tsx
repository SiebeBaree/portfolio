"use client";

import {
  MotionConfig,
  animate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { Frame } from "./Frame";
import type { Stop } from "./placement";
import {
  StageContext,
  type StageLayout,
  type StageValue,
} from "./stage-context";
import {
  CHAPTER_STOPS,
  EASE_IN_OUT,
  INTRO_DURATION,
  INTRO_HOLD,
  MORPH_SCREENS,
  TOTAL_SCREENS,
} from "./timeline";
import type { TravelerId } from "./travelers";

type SlotEntry = { id: TravelerId; stop: Stop; element: HTMLElement };

/** Takes the steps out of wheel scrolling without ever overshooting. */
const SCROLL_SPRING = { stiffness: 400, damping: 40, mass: 1 };

/**
 * The hero and chapters share one pinned viewport. It is a tall
 * section with a sticky screen inside: scrolling never moves the screen, it
 * only advances the script in timeline.ts. Stage owns that progress and the
 * measured slot positions the title travels between.
 */
export function Stage({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const slots = useRef(new Map<string, SlotEntry>());

  const [layout, setLayout] = useState<StageLayout>({});
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const screens = useTransform(scrollYProgress, (p) => p * TOTAL_SCREENS);
  const smoothScreens = useSpring(screens, SCROLL_SPRING);
  const position = reduceMotion ? screens : smoothScreens;

  const intro = useMotionValue(0);
  const morph = useTransform(position, [0, MORPH_SCREENS], [0, 1]);
  const story = useTransform(position, (value) =>
    Math.max(0, value - MORPH_SCREENS),
  );

  // Measure every slot against the screen, again whenever one of them or the
  // screen itself changes size. Slots never sit inside a transformed element,
  // so their rects are their true resting places.
  useLayoutEffect(() => {
    const origin = screen.current;
    if (!origin) return;

    const measure = () => {
      const { left, top } = origin.getBoundingClientRect();
      const next: StageLayout = {};
      for (const { id, stop, element } of slots.current.values()) {
        const rect = element.getBoundingClientRect();
        next[id] = {
          ...next[id],
          [stop]: {
            x: rect.left - left,
            y: rect.top - top,
            size: Number.parseFloat(getComputedStyle(element).fontSize),
          },
        };
      }
      setLayout(next);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(origin);
    for (const { element } of slots.current.values()) observer.observe(element);

    // The title only shows once it can be set in the real font.
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      measure();
      setReady(true);
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  // A page restored halfway down starts there instead of scrolling to it.
  // The browser puts the scroll back in the first moments after the page
  // mounts, before a visitor can have scrolled.
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const stop = screens.on("change", (value) => {
      smoothScreens.jump(value);
      setRestored(true);
    });
    const timer = setTimeout(stop, 300);
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [screens, smoothScreens]);

  // Play the load intro once. A page restored halfway down skips it.
  useEffect(() => {
    if (!ready) return;
    if (reduceMotion || restored || window.scrollY > 0) {
      intro.jump(1);
      return;
    }
    const controls = animate(intro, 1, {
      delay: INTRO_HOLD,
      duration: INTRO_DURATION,
      ease: EASE_IN_OUT,
    });
    return () => controls.stop();
  }, [ready, reduceMotion, restored, intro]);

  const registerSlot: StageValue["registerSlot"] = (id, stop, element) => {
    const key = `${id}:${stop}`;
    slots.current.set(key, { id, stop, element });
    return () => slots.current.delete(key);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="relative"
        ref={section}
        style={{ height: `${(TOTAL_SCREENS + 1) * 100}svh` }}
      >
        <div
          id="work"
          className="absolute"
          style={{ top: `${(MORPH_SCREENS + 0.1) * 100}svh` }}
        />
        {CHAPTER_STOPS.map((stop) => (
          <div
            key={stop}
            className="absolute inset-x-0 h-px snap-start snap-always"
            style={{ top: `${stop * 100}svh` }}
          />
        ))}
        <div ref={screen} className="sticky top-0 h-svh overflow-hidden">
          <StageContext
            value={{ intro, morph, story, layout, ready, registerSlot }}
          >
            <Frame />
            {children}
          </StageContext>
        </div>
      </section>
    </MotionConfig>
  );
}
