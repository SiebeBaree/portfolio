import Link from "next/link";
import type { CSSProperties } from "react";

import type { RoleContent } from "@/content/roles";

import { ART } from "./art";

import styles from "./RoleCard.module.css";

/**
 * One role as a card. All of the text keeps to the left, the highlight at the
 * top and what it is about at the bottom, so the right side is free for the
 * picture.
 */
export function RoleCard({ role }: { role: RoleContent }) {
  const Art = ART[role.id];
  const hue: CSSProperties & { "--hue": string } = { "--hue": role.hue };
  return (
    <div className={styles.card} data-role={role.id} style={hue}>
      <p className={styles.highlight}>
        <strong>{role.highlight.figure}</strong>
        {role.highlight.label}
      </p>
      <div className={styles.visual} aria-hidden>
        <Art />
      </div>
      <div className={styles.copy}>
        <h3>{role.name}</h3>
        <p>{role.text}</p>
        {role.link && <RoleLink {...role.link} />}
      </div>
    </div>
  );
}

/** A link to another website opens in a new tab, a page of this site does not. */
function RoleLink({ label, href }: NonNullable<RoleContent["link"]>) {
  return href.startsWith("/") ? (
    <Link href={href}>{label}</Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}
