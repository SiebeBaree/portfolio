/** Top of each coin in the stack, in percent. The last one is the face up. */
const STACK = [57, 47, 37, 27, 17, 0] as const;

/** The original Coinz icon stacked at the angle of the game poster. */
export function CoinzArt() {
  return (
    // The shadow lies outside the turn, so it falls the same way as the others.
    <div className="drop-shadow-[1.6cqw_1.9cqw_0_rgb(0_0_0/.16)]">
      <div className="relative aspect-square w-[min(30cqw,42cqh)] rotate-[22deg]">
        {STACK.map((top) => (
          <div
            key={top}
            className="absolute w-full -translate-y-1/4"
            style={{
              top: `${top}%`,
              transform:
                top === 0
                  ? "rotate(-18deg) scaleY(.72)"
                  : "scaleY(.63) rotate(-17deg)",
            }}
          >
            {/* The side of the coin: its outline again, a step lower. */}
            <svg
              viewBox="0 0 192 192"
              className="absolute inset-0 translate-y-[1.5cqw] fill-[#af5a00]"
            >
              <circle cx="96" cy="96.75" r="93.5" />
              <circle cx="96" cy="93" r="92.25" />
            </svg>
            <Coin className="relative block w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * The Coinz icon redrawn as vectors, because the only original is a 192px
 * bitmap and the card shows it several times that size.
 */
function Coin(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 192 192" {...props}>
      <circle cx="96" cy="96.75" r="93.5" fill="#f3900b" />
      <circle cx="96" cy="93" r="92.25" fill="#ffcc4d" />
      <circle cx="96" cy="92.5" r="73.25" fill="#ffad33" />
      <g fill="#ffd983">
        <path
          stroke="#ffd983"
          strokeWidth="2"
          strokeLinejoin="round"
          d="M129.35 66.89A42 42 0 1 0 129.35 118.61L120.21 110.8A30 30 0 1 1 120.21 74.7Z"
        />
        <rect x="89.75" y="38" width="13.5" height="20" rx="5.5" />
        <rect x="89.75" y="127.5" width="13.5" height="20" rx="5.5" />
      </g>
    </svg>
  );
}
