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
 * The last chapter: the newest posts next to a book of all of them. A click
 * turns its cover around the spine, which lands as the title page facing the
 * contents. Scrolling never turns it.
 */
export function Book({ posts }: { posts: readonly PostSummary[] }) {
  const [open, setOpen] = useState(false);
  const cover = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  /** The year of the newest post, printed on the cover and the title page. */
  const year = posts[0]?.date.slice(0, 4);

  // Opening moves the focus into the book, closing puts it back on the cover.
  useEffect(() => {
    if (!open) return;
    const coverButton = cover.current;
    closeButton.current?.focus({ preventScroll: true });
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      coverButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <div className={styles.writing} data-open={open}>
      <h3 className="sr-only">Writing</h3>
      <div className={styles.recent}>
        {posts.slice(0, 2).map((post) => (
          <PostLink key={post.slug} post={post} />
        ))}
        <Link href="/blog">All writing</Link>
      </div>
      <div className={styles.scene}>
        <div className={styles.volume}>
          <div className={styles.contents} id="contents" inert={!open}>
            <div className="flex items-baseline justify-between gap-2">
              <h4>Contents</h4>
              <button
                type="button"
                ref={closeButton}
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <div className={styles.pages}>
              {posts.map((post) => (
                <PostLink key={post.slug} post={post} />
              ))}
            </div>
            <Link href="/blog">All writing</Link>
          </div>
          <span aria-hidden className={styles.spine}>
            {BOOK.author}
          </span>
          <div className={styles.board}>
            <button
              type="button"
              ref={cover}
              className={styles.cover}
              inert={open}
              aria-expanded={open}
              aria-controls="contents"
              onClick={() => setOpen(true)}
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
    </div>
  );
}

function PostLink({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {post.title}
    </Link>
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
