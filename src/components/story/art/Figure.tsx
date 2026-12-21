import Image, { type StaticImageData } from "next/image";

/**
 * A cut-out photo standing on the bottom of its card. The card waits out of
 * sight until its chapter, so the photo loads with the page and is decoded
 * before the card wipes in.
 */
export function Figure({ photo }: { photo: StaticImageData }) {
  return (
    <Image
      alt=""
      src={photo}
      loading="eager"
      decoding="sync"
      sizes="(max-width: 760px) 100vw, 42vw"
      className="absolute inset-0 size-full object-contain object-bottom grayscale"
    />
  );
}
