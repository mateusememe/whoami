/**
 * Files of a talk photo (TalkItem.photo), relative to the site root. Two
 * widths in AVIF and WebP for <picture>, plus a 1200 px JPEG for share
 * cards and JSON-LD. All are 4:3.
 */
export const TALK_PHOTO = { width: 1280, height: 960, shareWidth: 1200, shareHeight: 900 } as const;

export function talkPhotoFiles(id: string) {
  const base = `images/talks/${id}`;
  return {
    avif: `${base}-640.avif 640w, ${base}-1280.avif 1280w`,
    webp: `${base}-640.webp 640w, ${base}-1280.webp 1280w`,
    fallback: `${base}-1280.webp`,
    share: `${base}-1200.jpg`,
    files: [640, 1280].flatMap((width) => [`${base}-${width}.avif`, `${base}-${width}.webp`]).concat(`${base}-1200.jpg`),
  };
}
