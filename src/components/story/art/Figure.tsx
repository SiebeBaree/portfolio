import Image, { type StaticImageData } from "next/image";

type FigureProps = { photo: StaticImageData; alt: string };

/**
 * A cut-out photo standing on the bottom of its card. The card waits out of
 * sight until its chapter, so the photo loads with the page and is decoded
 * before the card wipes in. It loads at low priority, behind everything the
 * hero needs.
 */
export function Figure({ photo, alt }: FigureProps) {
  return (
    <Image
      alt={alt}
      src={photo}
      loading="eager"
      fetchPriority="low"
      decoding="sync"
      sizes="(max-width: 760px) 100vw, 42vw"
      className="absolute inset-0 size-full object-contain object-bottom"
    />
  );
}
