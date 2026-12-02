import type { CSSProperties } from "react";
import { talkPhotoFiles, TALK_PHOTO } from "@/lib/talkPhoto";
import { cn } from "@/lib/utils";

interface TalkPhotoProps {
  /** File name base (TalkPhoto.file). */
  file: string;
  /** Width of the largest file (TalkItem.photo.width). */
  width?: number;
  /** CSS object-position kept in view when the frame crops the photo. */
  focus?: string;
  /** Slow zoom and drift, looping (the opening of a talk page). Still under reduced motion. */
  live?: boolean;
  alt: string;
  /** The `sizes` attribute: how wide the photo shows at each viewport. */
  sizes: string;
  /** Above the fold (the talk page): load right away instead of lazily. */
  eager?: boolean;
  className?: string;
}

/** A talk photo as <picture>: AVIF, then WebP, in two widths, with its intrinsic size against layout shift. */
export const TalkPhoto = ({ file, width = TALK_PHOTO.width, focus, live, alt, sizes, eager, className }: TalkPhotoProps) => {
  const base = import.meta.env.BASE_URL;
  const files = talkPhotoFiles(file, width);
  const withBase = (srcSet: string) =>
    srcSet
      .split(", ")
      .map((entry) => `${base}${entry}`)
      .join(", ");
  return (
    <picture className={cn("block", live && "photo-live", className)} style={focus ? ({ "--focus": focus } as CSSProperties) : undefined}>
      <source type="image/avif" srcSet={withBase(files.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={withBase(files.webp)} sizes={sizes} />
      <img
        src={`${base}${files.fallback}`}
        alt={alt}
        width={width}
        height={Math.round((width * 3) / 4)}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover"
        style={focus ? { objectPosition: focus } : undefined}
      />
    </picture>
  );
};
