"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { RacingLine } from "@/components/hero/RacingLine";
import { Cross } from "@/components/stage/Cross";
import { BOOK } from "@/content/book";
import { formatDate } from "@/lib/format-date";
import type { PostSummary } from "@/lib/posts";

import styles from "./Book.module.css";

/**
 * The posts as a book. Its cover turns around the spine and lands as the
 * title page, facing the contents. Scrolling never turns it. The section
 * spans the page so the frame lines can run through it, the spread inside
 * holds the list and the book.
 */
export function Book({ posts }: { posts: readonly PostSummary[] }) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  /** The year of the newest post, printed on the cover and the title page. */
  const year = posts[0]?.date.slice(0, 4);

  function showBook(button: HTMLButtonElement) {
    opener.current = button;
    setOpen(true);
  }

  function closeBook() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      opener.current?.focus({ preventScroll: true });
      return;
    }
    const button = closeButton.current;
    button?.focus({ preventScroll: true });
    button?.closest("#contents")?.scrollIntoView({ block: "nearest" });
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section
      id="writing"
      className={styles.writing}
      aria-label="Writing"
      data-open={open}
    >
      <div className={styles.spread}>
        <div className={styles.recent}>
          <h2>Writing</h2>
          {posts.slice(0, 2).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.title}
            </Link>
          ))}
          <button
            type="button"
            aria-controls="contents"
            aria-expanded={open}
            onClick={(event) =>
              open ? closeBook() : showBook(event.currentTarget)
            }
          >
            {open ? "Close the book" : "Open the book"}
          </button>
        </div>
        <div className={styles.volume}>
          <div className={styles.contents} id="contents" inert={!open}>
            <div className="flex items-baseline justify-between gap-2">
              <h2>Contents</h2>
              <button type="button" ref={closeButton} onClick={closeBook}>
                Close
              </button>
            </div>
            <div className={styles.pages}>
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.title}
                </Link>
              ))}
            </div>
            <Link href="/blog">All writing</Link>
          </div>
          <div className={styles.board}>
            <button
              type="button"
              className={styles.cover}
              inert={open}
              aria-expanded={open}
              aria-controls="contents"
              onClick={(event) => showBook(event.currentTarget)}
            >
              <CoverFrame />
              <span className="sr-only">Open the book</span>
              <span className={styles.top}>
                <span>{BOOK.author}</span>
                <span>{year}</span>
              </span>
              <span className={styles.band}>
                <RacingLine className={styles.print} />
              </span>
              <span className={styles.title}>{BOOK.title}</span>
            </button>
            <div className={styles.inside} inert={!open}>
              <p className={styles.title}>{BOOK.title}</p>
              <p>{BOOK.author}</p>
              <p className={styles.about}>{BOOK.about}</p>
              <time>{year}</time>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Where the cover's four lines lie, as the top left pixel of each. */
const NEAR = "6cqw";
const FAR = "calc(100% - 6cqw - 1px)";
const INK_CROSS = "before:bg-ink after:bg-ink";

/** The hairlines of the stage, printed on the cover with a mark where they cross. */
function CoverFrame() {
  return (
    <span aria-hidden className="absolute inset-0 *:absolute">
      <span className="inset-x-0 h-px bg-ink/20" style={{ top: NEAR }} />
      <span className="inset-x-0 h-px bg-ink/20" style={{ top: FAR }} />
      <span className="inset-y-0 w-px bg-ink/20" style={{ left: NEAR }} />
      <span className="inset-y-0 w-px bg-ink/20" style={{ left: FAR }} />
      {[NEAR, FAR].flatMap((top) =>
        [NEAR, FAR].map((left) => (
          <span key={top + left} style={{ top, left }}>
            <Cross className={INK_CROSS} />
          </span>
        )),
      )}
    </span>
  );
}
