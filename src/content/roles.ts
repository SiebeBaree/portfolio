type Role = {
  id: string;
  phrase: string;
  /** The one number worth remembering, with what it counts. */
  highlight: { figure: string; label: string };
  name: string;
  text: string;
  hue: string;
  /** A deeper neighbour of the hue, which the phrase box runs in from. */
  shade: string;
  link?: { label: string; href: string };
};

export const ROLES = [
  {
    id: "entrepreneur",
    phrase: "an entrepreneur",
    highlight: { figure: "$260K", label: "raised" },
    name: "Enkryptify",
    text: "I co-founded Enkryptify to help developers manage API keys. We raised venture capital and hired our first employee.",
    hue: "#69a8ff",
    shade: "#6a7cff",
    link: { label: "Why we shut it down", href: "/blog/why-enkryptify-failed" },
  },
  {
    id: "programmer",
    phrase: "a programmer",
    highlight: { figure: "16K", label: "daily players at its peak" },
    name: "Coinz",
    text: "A game inside Discord. I built an economy where you could trade stocks, hire your friends and run a business.",
    hue: "#ffbe32",
    shade: "#ff8f3a",
    link: {
      label: "See the code",
      href: "https://github.com/SiebeBaree/Coinz",
    },
  },
  {
    id: "driver",
    phrase: "a racing driver",
    highlight: { figure: "8th", label: "out of 100K drivers" },
    name: "Karting",
    text: "I got there without ever having a coach or competing in a race.",
    hue: "#ff6042",
    shade: "#f23a3a",
  },
  {
    id: "athlete",
    phrase: "a gym rat",
    highlight: { figure: "5-7", label: "days a week" },
    name: "Gym",
    text: "I started four years ago at 57 kg and 1m90, as a challenge to push myself hard every single time. I'm around 80 kg now and I'm not done growing.",
    hue: "#dfddd6",
    shade: "#aeaba1",
  },
] as const satisfies readonly Role[];

export type RoleId = (typeof ROLES)[number]["id"];
export type RoleContent = Role & { id: RoleId };
