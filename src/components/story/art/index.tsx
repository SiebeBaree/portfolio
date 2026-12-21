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
  driver: () => (
    <Figure
      photo={karting}
      alt="Siebe Barée in a racing suit and a white helmet"
    />
  ),
  athlete: () => <Figure photo={gym} alt="Siebe Barée in gym clothes" />,
} satisfies Record<RoleId, ComponentType>;
