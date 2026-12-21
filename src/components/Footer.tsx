"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import burst from "@/assets/creation-burst.webp";
import figure from "@/assets/creation-figure.webp";
import { LINKS } from "@/content/links";

import { Cross } from "./stage/Cross";

import styles from "./Footer.module.css";

type LinkId = "mail" | "x" | "in" | "blog";
type Ray = { angle: number; reach?: number; link?: LinkId };

/**
 * The rays of the burst as measured on the fresco: where each one points, in
 * degrees, and how far its line runs from the middle of the burst, in
 * hundredths of the footer's width. A ray with a link stops on the frame, the
 * others run off the footer. The line to "blog" ends on the right frame line,
 * which the stylesheet places, and the ray at his finger has no line.
 */
const RAYS: readonly Ray[] = [
  { angle: 8, reach: 19.697 },
  { angle: 49, link: "blog" },
  { angle: 81, reach: 34.277, link: "in" },
  { angle: 117, reach: 37.997, link: "x" },
  { angle: 147, reach: 62.161, link: "mail" },
  { angle: 215, reach: 38.547 },
  { angle: 237, reach: 26.362 },
  { angle: 266, reach: 22.163 },
  { angle: 299, reach: 25.279 },
  { angle: 316, reach: 27.115 },
  { angle: 345, reach: 20.193 },
];

const NODES = RAYS.flatMap(({ link }) => link ?? []);

/**
 * The end of the page: the fresco on the bottom edge and the ways to reach
 * Siebe above it. On wide screens every ray of the burst runs on as a
 * hairline behind him, four of them end on the frame and carry a link, and
 * the lines draw once when the footer comes into view. Narrow screens get the
 * links as rows and no lines.
 */
export function Footer({ year }: { year: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.4 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  function copyEmail(event: MouseEvent<HTMLAnchorElement>) {
    // Without a clipboard, or when it refuses, the link is a plain mailto.
    if (!navigator.clipboard) return;
    event.preventDefault();
    const mail = event.currentTarget.href;
    navigator.clipboard.writeText(LINKS.email).then(
      () => setCopied(true),
      () => window.location.assign(mail),
    );
  }

  return (
    <footer id="contact" className={styles.footer}>
      <div ref={stage} className={styles.stage} data-in={inView}>
        <div aria-hidden className={styles.frame}>
          <i />
          <i />
          <i />
        </div>
        <Cross className={styles.near} />
        <Cross className={styles.far} />

        <nav className={styles.links} aria-label="Contact">
          <a
            data-link="mail"
            href={`mailto:${LINKS.email}`}
            onClick={copyEmail}
          >
            <span className={styles.roll} data-copied={copied}>
              <span>{LINKS.email}</span>
              <span aria-hidden>Copied</span>
            </span>
            <Arrow />
          </a>
          <a data-link="x" href={LINKS.x} target="_blank" rel="noreferrer">
            X
            <Arrow />
          </a>
          <a
            data-link="in"
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
            <Arrow />
          </a>
          <Link data-link="blog" href="/blog">
            Thoughts
            <Arrow />
          </Link>
        </nav>
        <output className="sr-only">{copied ? "Copied" : ""}</output>

        <p className={styles.legal}>© {year} Siebe Barée</p>

        <div className={styles.fresco}>
          <div aria-hidden className={styles.rays}>
            {RAYS.map((ray, index) => (
              <i
                key={ray.angle}
                data-link={ray.link}
                style={line(ray, index)}
              />
            ))}
          </div>
          <Image
            src={figure}
            alt="Siebe Barée reaching out to touch the orange Claude symbol in a fresco inspired by The Creation of Adam."
            sizes="65vw"
            className={styles.figure}
          />
          <Image src={burst} alt="" sizes="43vw" className={styles.burst} />
        </div>

        {NODES.map((link) => (
          <i key={link} aria-hidden data-link={link} className={styles.node} />
        ))}
      </div>
    </footer>
  );
}

/** Turns a ray into the line that runs on from it. */
function line({ angle, reach }: Ray, index: number) {
  const style: CSSProperties & { "--i": number } = {
    rotate: `${-angle}deg`,
    width: reach === undefined ? undefined : `${reach}cqw`,
    "--i": index,
  };
  return style;
}

/** Marks a row as a link on narrow screens. */
function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
