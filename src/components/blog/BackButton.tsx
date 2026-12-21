"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Leads back to the list of posts. A visitor who came from a page of this
 * site returns to where they were on it, anyone else gets the blog page.
 */
export function BackButton({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <Link
      href="/blog"
      className={className}
      onClick={(event) => {
        // The history a page can see only holds pages of its own site, so
        // an earlier entry is the page the visitor came from.
        if (!("navigation" in window)) return;
        if ((window.navigation.currentEntry?.index ?? 0) === 0) return;
        event.preventDefault();
        router.back();
      }}
    >
      <span className="font-medium text-sky">Back</span>
    </Link>
  );
}
