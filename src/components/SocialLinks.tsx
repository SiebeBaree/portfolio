import { LINKS } from "@/content/links";

/** Where to reach Siebe, with the mark of each network as an SVG path. */
export const SOCIALS = [
  {
    label: "LinkedIn",
    href: LINKS.linkedin,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "X",
    href: LINKS.x,
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
] as const;

/** The mark of a network, the size of the text around it. */
export function SocialIcon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[1.15em] shrink-0 fill-current"
    >
      <path d={path} />
    </svg>
  );
}

/** Where to follow Siebe, as icons the size of the text around them. */
export function SocialLinks() {
  return (
    <div className="flex items-center gap-[0.9em]">
      {SOCIALS.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="transition-colors hover:text-chalk"
        >
          <SocialIcon path={social.path} />
        </a>
      ))}
    </div>
  );
}
