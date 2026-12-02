/**
 * Files of a photo of a talk (TalkItem.photos), relative to the site root.
 * Two widths in AVIF and WebP for <picture> (640 px and the photo's full
 * width), plus <id>-share.jpg for share cards and JSON-LD. All are 4:3.
 */
export const TALK_PHOTO = { width: 1280, height: 960 } as const;

/** Width of the share JPEG: the photo's width up to 1200 px. */
export const shareSize = (width: number = TALK_PHOTO.width) => {
  const shareWidth = Math.min(width, 1200);
  return { width: shareWidth, height: Math.round((shareWidth * 3) / 4) };
};

export function talkPhotoFiles(file: string, width: number = TALK_PHOTO.width) {
  const base = `images/talks/${file}`;
  return {
    avif: `${base}-640.avif 640w, ${base}-${width}.avif ${width}w`,
    webp: `${base}-640.webp 640w, ${base}-${width}.webp ${width}w`,
    fallback: `${base}-${width}.webp`,
    share: `${base}-share.jpg`,
    files: [640, width].flatMap((size) => [`${base}-${size}.avif`, `${base}-${size}.webp`]).concat(`${base}-share.jpg`),
  };
}
