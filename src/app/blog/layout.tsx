import Link from "next/link";
import type { ReactNode } from "react";

import { SocialLinks } from "@/components/SocialLinks";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="hero-links min-h-svh bg-void px-edge text-chalk">
      <div className="mx-auto max-w-[68rem]">
        <nav className="flex items-center justify-between border-b border-line py-6 text-lg font-medium tracking-tight">
          <Link href="/">Siebe Barée</Link>
          <Link className="text-sky" href="/blog">
            All writing
          </Link>
        </nav>
        {children}
        <footer className="flex flex-wrap items-baseline justify-between gap-5 border-t border-line py-10 text-xl">
          Follow my next build
          <div className="text-sky">
            <SocialLinks />
          </div>
        </footer>
      </div>
    </div>
  );
}
