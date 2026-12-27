// M15: the images of the twelve sign handbooks (cover, three inner pages, share image), looked up by sign slug.
// Rendered from the handbook PDFs (which stay out of the repository): pages 1, 5, 7 and 21.
type Img = { default: ImageMetadata };
const files = import.meta.glob<Img>('./prirucnici/*.jpg', { eager: true });

function pick(name: string): ImageMetadata {
  const file = files[`./prirucnici/${name}.jpg`];
  if (!file) throw new Error(`Missing handbook image: ${name}.jpg`);
  return file.default;
}

export const handbookCover = (slug: string) => pick(`${slug}-naslovna`);
export const handbookShare = (slug: string) => pick(`${slug}-share`);
/** Page 5 (the word for each month), page 7 (the drawing of the year), page 21 (January). */
export const handbookPages = (slug: string) => [5, 7, 21].map((n) => pick(`${slug}-strana-${n}`));
