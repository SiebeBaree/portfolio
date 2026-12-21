import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";

type PhraseBoxProps = {
  /** The colour of what the phrase is about. Changing it blends over. */
  hue: string;
  /** The colour the box starts in before it runs into the hue. */
  shade: string;
  /** False keeps the box wiped shut. */
  shown?: boolean;
  className?: string;
  children: ReactNode;
};

/** The coloured box around the phrase that finishes "Siebe Barée ...". */
export function PhraseBox({
  hue,
  shade,
  shown = true,
  className,
  children,
}: PhraseBoxProps) {
  const style: CSSProperties & { "--box-hue": string; "--box-shade": string } =
    { "--box-hue": hue, "--box-shade": shade };

  return (
    <span
      className={cn(
        "phrase-box inline-flex overflow-hidden px-[0.26em] pt-[0.05em] pb-[0.12em] text-ink",
        shown ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]",
        className,
      )}
      style={style}
    >
      {children}
    </span>
  );
}
