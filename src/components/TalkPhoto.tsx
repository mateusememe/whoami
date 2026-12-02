import { talkPhotoFiles, TALK_PHOTO } from "@/lib/talkPhoto";
import { cn } from "@/lib/utils";

interface TalkPhotoProps {
  /** Talk id; picks the files. */
  id: string;
  alt: string;
  /** The `sizes` attribute: how wide the photo shows at each viewport. */
  sizes: string;
  /** Above the fold (the talk page): load right away instead of lazily. */
  eager?: boolean;
  className?: string;
}

/** A talk photo as <picture>: AVIF, then WebP, in two widths, with its intrinsic size against layout shift. */
export const TalkPhoto = ({ id, alt, sizes, eager, className }: TalkPhotoProps) => {
  const base = import.meta.env.BASE_URL;
  const files = talkPhotoFiles(id);
  const withBase = (srcSet: string) =>
    srcSet
      .split(", ")
      .map((entry) => `${base}${entry}`)
      .join(", ");
  return (
    <picture className={cn("block", className)}>
      <source type="image/avif" srcSet={withBase(files.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={withBase(files.webp)} sizes={sizes} />
      <img
        src={`${base}${files.fallback}`}
        alt={alt}
        width={TALK_PHOTO.width}
        height={TALK_PHOTO.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </picture>
  );
};
