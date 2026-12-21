import type { ComponentType } from "react";

import gym from "@/assets/gym.webp";
import karting from "@/assets/karting.webp";
import type { RoleId } from "@/content/roles";

import { CoinzArt } from "./CoinzArt";
import { EnkryptifyArt } from "./EnkryptifyArt";
import { Figure } from "./Figure";

export const ART = {
  entrepreneur: EnkryptifyArt,
  programmer: CoinzArt,
  driver: () => <Figure photo={karting} />,
  athlete: () => <Figure photo={gym} />,
} satisfies Record<RoleId, ComponentType>;
