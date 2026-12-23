import type { ComponentType } from "react";

import gymSilhouette from "@/assets/gym-silhouette.webp";
import gym from "@/assets/gym.webp";
import kartingSilhouette from "@/assets/karting-silhouette.webp";
import karting from "@/assets/karting.webp";
import type { RoleId } from "@/content/roles";

import { CoinzArt } from "./CoinzArt";
import { EnkryptifyArt } from "./EnkryptifyArt";
import { GYM_RIBBON, KARTING_RIBBON } from "./ribbon";
import { WrappedFigure } from "./WrappedFigure";

export const ART = {
  entrepreneur: EnkryptifyArt,
  programmer: CoinzArt,
  driver: () => (
    <WrappedFigure
      photo={karting}
      silhouette={kartingSilhouette}
      alt="Siebe Barée in a racing suit and a white helmet"
      ribbon={KARTING_RIBBON}
    />
  ),
  athlete: () => (
    <WrappedFigure
      photo={gym}
      silhouette={gymSilhouette}
      alt="Siebe Barée in gym clothes"
      ribbon={GYM_RIBBON}
    />
  ),
} satisfies Record<RoleId, ComponentType>;
