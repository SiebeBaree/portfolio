"use client";

import { cn } from "@/lib/cn";

import type { Stop } from "./placement";
import { useStage } from "./stage-context";
import { TRAVELERS, type TravelerId } from "./travelers";

type SlotProps = { id: TravelerId; stop: Stop; className?: string };

/**
 * An invisible copy of a traveler that holds its place in a layout. Put one
 * wherever the traveler should rest and size it with font-size: the stage
 * measures it and the traveler flies there. A slot must never sit inside an
 * element that gets transformed, or the measurement would be off.
 */
export function Slot({ id, stop, className }: SlotProps) {
  const { registerSlot } = useStage();

  return (
    <span
      ref={(element) => (element ? registerSlot(id, stop, element) : undefined)}
      aria-hidden
      className={cn(
        "invisible inline-block leading-none whitespace-nowrap",
        TRAVELERS[id].className,
        className,
      )}
    >
      {TRAVELERS[id].text}
    </span>
  );
}
