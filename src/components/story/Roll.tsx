"use client";

import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

import { EASE_OUT } from "@/components/stage/timeline";
import { cn } from "@/lib/cn";

type RollProps = {
  items: readonly string[];
  /** Index of the item to show. -1 parks every item below the line. */
  active: number;
  className?: string;
};

/**
 * One line that swaps its text like a counter: the next item rolls in from
 * below while the line glides to its width, so whatever follows on the same
 * line moves along instead of jumping.
 */
export function Roll({ items, active, className }: RollProps) {
  const line = useRef<HTMLSpanElement>(null);
  const [widths, setWidths] = useState<readonly number[]>([]);

  useLayoutEffect(() => {
    const texts = line.current?.querySelectorAll<HTMLElement>(":scope > span");
    if (!texts) return;

    const observer = new ResizeObserver(() =>
      setWidths(Array.from(texts, (text) => text.offsetWidth)),
    );
    for (const text of texts) observer.observe(text);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={line}
      className={cn(
        "inline-grid justify-items-start transition-[width] duration-900 ease-out-expo motion-reduce:transition-none",
        className,
      )}
      style={{ width: widths[Math.max(active, 0)] }}
    >
      {items.map((item, index) => (
        <motion.span
          key={item}
          className="whitespace-nowrap [grid-area:1/1]"
          initial={false}
          animate={{
            y: `${(index - active) * 135}%`,
            opacity: index === active ? 1 : 0,
          }}
          transition={{
            duration: 0.9,
            ease: EASE_OUT,
            // The old text is gone before the line has changed width.
            opacity: { duration: index === active ? 0.9 : 0.3 },
          }}
        >
          {item}
        </motion.span>
      ))}
    </span>
  );
}
