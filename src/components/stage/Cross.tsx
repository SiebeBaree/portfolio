import { cn } from "@/lib/cn";

/**
 * The mark where two frame lines cross. Position it on the top left pixel of
 * the crossing and it centres itself there.
 */
export function Cross({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -mt-[5px] -ml-[5px] size-[11px] before:absolute before:inset-x-0 before:top-[5px] before:h-px before:bg-chalk/70 after:absolute after:inset-y-0 after:left-[5px] after:w-px after:bg-chalk/70",
        className,
      )}
    />
  );
}
