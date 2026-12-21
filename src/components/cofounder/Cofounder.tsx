"use client";

import { type CSSProperties, useState } from "react";

import { SOCIALS, SocialIcon } from "@/components/SocialLinks";
import { COFOUNDER_HUE } from "@/content/chapters";
import { PITCH, TRAITS } from "@/content/cofounder";

import { TRAIT_ART } from "./art";

/** X first: it is where Siebe answers fastest. */
const MESSAGE_LINKS = SOCIALS.toReversed();

/**
 * Who Siebe is looking for: one card per trait, then a row with what this
 * means to him and the two places to message him. The cards share one
 * colour, which the headline box picks up.
 */
export function Cofounder({ active }: { active: boolean }) {
  const hue: CSSProperties & { "--hue": string } = { "--hue": COFOUNDER_HUE };

  return (
    <div className="flex size-full flex-col gap-3 bg-void" style={hue}>
      <ul className="grid min-h-0 flex-1 grid-rows-3 gap-3 story-row:grid-cols-3 story-row:grid-rows-1">
        {TRAITS.map((trait) => (
          <TraitCard key={trait.id} trait={trait} active={active} />
        ))}
      </ul>
      <div className="flex flex-col border border-line text-[clamp(.875rem,1.4vw,1.3125rem)] tracking-[-.015em] story-row:flex-row">
        <p className="flex-1 self-center px-[1.1em] py-[.7em] leading-[1.3] text-balance">
          {PITCH}
        </p>
        <div className="grid grid-cols-2">
          {MESSAGE_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-[.6em] border-l border-void bg-chalk px-[1.1em] py-[.8em] font-medium whitespace-nowrap text-ink transition-colors first:border-l-0 hover:bg-(--hue)"
            >
              <SocialIcon path={social.path} />
              <span className="mr-[.9em]">
                <span className="hidden story-row:inline">Message me on </span>
                {social.label}
              </span>
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="ml-auto size-[.8em] shrink-0 fill-none stroke-current stroke-[1.75]"
              >
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

type TraitCardProps = { trait: (typeof TRAITS)[number]; active: boolean };

/** A trait with its illustration, which plays again whenever it is hovered. */
function TraitCard({ trait, active }: TraitCardProps) {
  const [run, setRun] = useState(0);
  const Art = TRAIT_ART[trait.id];

  return (
    <li
      className="flex min-h-0 items-center overflow-hidden bg-(--hue) text-ink story-row:flex-col story-row:items-stretch"
      onPointerEnter={() => setRun((count) => count + 1)}
    >
      <div className="h-full w-[38%] shrink-0 p-2 story-row:h-auto story-row:min-h-0 story-row:w-auto story-row:flex-1 story-row:p-[5%] story-row:pb-0">
        <Art key={run} play={active} />
      </div>
      <p className="pr-5 text-[clamp(1.125rem,4.6vw,1.5rem)] leading-[1.08] font-medium tracking-[-0.03em] story-row:p-[clamp(.75rem,2.2vw,2.25rem)] story-row:text-[clamp(1rem,2.3vw,2.375rem)]">
        {trait.text}
      </p>
    </li>
  );
}
