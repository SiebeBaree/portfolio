const SECRETS = [
  { name: "DATABASE_URL", length: 14 },
  { name: "STRIPE_SECRET_KEY", length: 9 },
  { name: "OPENAI_API_KEY", length: 12 },
  { name: "SENTRY_AUTH_TOKEN", length: 8 },
  { name: "RESEND_API_KEY", length: 11 },
] as const;

/** Enkryptify as a visitor would meet it: a list of secrets, all masked. */
export function EnkryptifyArt() {
  return (
    <div className="flex size-full flex-col overflow-hidden bg-ink text-[min(5cqw,8cqh,1.6rem)] text-chalk shadow-xl">
      <div className="flex items-center gap-[.65em] border-b border-line px-[1.2em] py-[.65em]">
        <svg viewBox="0 0 1024 1024" className="size-[1.25em] fill-(--hue)">
          <path d="M1024 82H867.024L515.282 511.949L867.024 941.898H1024L675.165 511.949L1024 82Z" />
          <path d="M738.462 82H0V941.898H736.29L436.536 572.955H244.46V697.873H378.331L480.189 819.885H121.313V204.012H477.279L378.331 327.458H244.46V450.943H439.446L738.462 82Z" />
        </svg>
        <span>Enkryptify</span>
        <span className="text-chalk/30">/</span>
        <span className="text-(--hue)">production</span>
      </div>
      <ul className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 font-mono text-[.8em]">
        {SECRETS.map((secret) => (
          <li
            key={secret.name}
            className="flex items-center justify-between gap-3 border-b border-line px-[1.5em]"
          >
            <span className="text-chalk/85">{secret.name}</span>
            <span className="overflow-hidden tracking-[0.2em] text-chalk/40">
              {"•".repeat(secret.length)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
