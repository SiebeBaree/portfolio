import { useMotionValueEvent } from "motion/react";
import { useState } from "react";

import { useStage } from "./stage-context";
import { chapterAt } from "./timeline";

/** Index of the chapter the scroll position is currently holding on. */
export function useChapter(): number {
  const { story } = useStage();
  const [active, setActive] = useState(0);

  useMotionValueEvent(story, "change", (value) => setActive(chapterAt(value)));

  return active;
}
