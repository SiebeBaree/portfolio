"use client";

import { type CSSProperties, useState } from "react";

import portrait from "@/assets/portrait.webp";
import { SOCIALS, SocialIcon } from "@/components/SocialLinks";
import { Figure } from "@/components/story/art/Figure";
import { COFOUNDER_HUE } from "@/content/chapters";
import { TRAITS } from "@/content/cofounder";

import { TRAIT_ART } from "./art";
import { Seat } from "./Seat";

import styles from "./Cofounder.module.css";

/** X first: it is where Siebe answers fastest. */
const MESSAGE_LINKS = SOCIALS.toReversed();

/**
 * Who Siebe is looking for, as one card built like the role cards. He stands
 * on the right next to the outline of the person who is still missing. The
 * traits keep to the bottom left, with the two places to message him.
 */
export function Cofounder({ active }: { active: boolean }) {
  const hue: CSSProperties & { "--hue": string } = { "--hue": COFOUNDER_HUE };

  return (
    <div className={styles.card} style={hue}>
      <div className={styles.seat}>
        <Seat play={active} />
      </div>
      <div className={styles.him}>
        <Figure photo={portrait} alt="Siebe Barée" />
      </div>
      <div className={styles.copy}>
        <ul className={styles.traits}>
          {TRAITS.map((trait) => (
            <Trait key={trait.id} trait={trait} active={active} />
          ))}
        </ul>
        <div className={styles.links}>
          {MESSAGE_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon path={social.path} />
              <span>
                <span className={styles.lead}>Message me on </span>
                {social.label}
              </span>
              <svg aria-hidden viewBox="0 0 16 16" className={styles.arrow}>
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

type TraitProps = { trait: (typeof TRAITS)[number]; active: boolean };

/** A trait behind its drawing, which plays again whenever the line is hovered. */
function Trait({ trait, active }: TraitProps) {
  const [run, setRun] = useState(0);
  const Art = TRAIT_ART[trait.id];

  return (
    <li onPointerEnter={() => setRun((count) => count + 1)}>
      <div className={styles.marker}>
        <Art key={run} play={active} />
      </div>
      <p>{trait.text}</p>
    </li>
  );
}
