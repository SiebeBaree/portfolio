"use client";

import { type MotionValue, clamp, motion, useTransform } from "motion/react";

const LINES = Array.from({ length: 7 }, (_, i) => ({
  d: `M-50 ${477 + i * 8} C160 ${454 + i * 9} 414 ${493 + i * 10} 480 ${360 + i * 10} S500 ${210 + i * 7} 589 ${211 + i * 7} S751 ${251 + i * 9} 865 ${177 + i * 7} S1032 ${111 + i * 6} 1240 ${148 + i * 8}`,
  strokeWidth: i === 0 ? 4 : 1.75,
  opacity: 1 - i * 0.11,
}));

/** How much later each line sets off than the one above it, as a share of the draw. */
const TRAIL = 0.06;

type RacingLineProps = {
  className?: string;
  /** 0 to 1 draws the lines from left to right. Left out, they are simply there. */
  draw?: MotionValue<number>;
};

/** The same racing line crosses the portrait, book and sign-off. */
export function RacingLine({ className, draw }: RacingLineProps) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 1200 700"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
    >
      {LINES.map((line, index) =>
        draw ? (
          <DrawnLine key={line.d} {...line} index={index} draw={draw} />
        ) : (
          <path key={line.d} {...line} />
        ),
      )}
    </svg>
  );
}

type DrawnLineProps = (typeof LINES)[number] & {
  index: number;
  draw: MotionValue<number>;
};

/** One line of the bundle. The thick one leads and the rest trail behind it. */
function DrawnLine({ index, draw, ...line }: DrawnLineProps) {
  const last = (LINES.length - 1) * TRAIL;
  const pathLength = useTransform(draw, (value) =>
    clamp(0, 1, value * (1 + last) - index * TRAIL),
  );

  return <motion.path {...line} style={{ pathLength }} />;
}
