import { ROLES } from "./roles";

type Chapter = {
  id: string;
  /** Joins the name to the phrase: "Siebe Barée <lead> <phrase>". */
  lead?: string;
  phrase: string;
  /** Carries the sentence on into what the chapter shows: "<phrase> <tail>". */
  tail?: string;
  /** Colour of what the chapter shows. The box around the phrase picks it up. */
  hue: string;
  /** A deeper neighbour of the hue, which the box runs in from. */
  shade: string;
  /** Screens of scrolling the chapter holds the stage for. */
  screens: number;
};

export const COFOUNDER_HUE = "#79e08f";

export const CHAPTERS: readonly Chapter[] = [
  ...ROLES.map((role) => ({
    id: role.id,
    lead: "is",
    phrase: role.phrase,
    hue: role.hue,
    shade: role.shade,
    screens: 1,
  })),
  {
    id: "cofounder",
    lead: "is looking for",
    phrase: "a co-founder",
    tail: "who",
    hue: COFOUNDER_HUE,
    shade: "#45d3b4",
    screens: 1,
  },
  {
    id: "writing",
    phrase: "writes",
    // The paper of the book.
    hue: "#f0ede3",
    shade: "#d9d4c4",
    screens: 1,
  },
];

export const COFOUNDER_INDEX = ROLES.length;
export const WRITING_INDEX = COFOUNDER_INDEX + 1;
