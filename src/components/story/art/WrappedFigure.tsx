import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import { Figure } from "./Figure";
import { PHOTO_HEIGHT, type Ribbon } from "./ribbon";

import styles from "./WrappedFigure.module.css";

type WrappedFigureProps = {
  photo: StaticImageData;
  /** The outline of the photo filled in, which cuts out the shadow and the front lines. */
  silhouette: StaticImageData;
  alt: string;
  ribbon: Ribbon;
};

/**
 * A cut-out photo that stands off its card: it drops a shadow on it and the
 * ribbon passes behind him and back in front. The whole ribbon lies behind
 * the photo in ink. Where it passes in front it is drawn again in chalk, cut
 * to his outline, so the two meet exactly at his edge.
 */
export function WrappedFigure({
  photo,
  silhouette,
  alt,
  ribbon,
}: WrappedFigureProps) {
  const outline: CSSProperties & { "--outline": string } = {
    "--outline": `url(${silhouette.src})`,
  };
  // The same box as the photo, so the ribbon lines up with him at every size.
  const lines = {
    viewBox: `${(-PHOTO_HEIGHT * photo.width) / photo.height / 2} 0 ${(PHOTO_HEIGHT * photo.width) / photo.height} ${PHOTO_HEIGHT}`,
    preserveAspectRatio: "xMidYMax meet",
  };

  return (
    <div className={styles.figure} style={outline}>
      <div className={styles.shadow} />
      <svg {...lines} className={styles.loop}>
        {ribbon.map(({ loop, strokeWidth, opacity }) => (
          <path key={loop} d={loop} {...{ strokeWidth, opacity }} />
        ))}
      </svg>
      <Figure photo={photo} alt={alt} />
      <svg {...lines} className={styles.front}>
        {ribbon.map(({ front, strokeWidth, opacity }) => (
          <path key={front} d={front} {...{ strokeWidth, opacity }} />
        ))}
      </svg>
    </div>
  );
}
