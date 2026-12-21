import type { ComponentType } from "react";

import type { TraitId } from "@/content/cofounder";

import type { TraitArtProps } from "./Canvas";
import { GlobalArt } from "./GlobalArt";
import { PeopleArt } from "./PeopleArt";
import { SleeplessArt } from "./SleeplessArt";

/** The illustration of every trait. */
export const TRAIT_ART: Record<TraitId, ComponentType<TraitArtProps>> = {
  sleepless: SleeplessArt,
  global: GlobalArt,
  people: PeopleArt,
};
