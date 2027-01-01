/*
 * Paths for the images in the new homepage sections. To fill an empty box, put the file (WebP or AVIF)
 * in /public/images/home/ and set its path in `src`, for example "/images/home/crm.webp".
 */
export type HomeImage = {
  id: string;
  src?: string;
  alt: string;
  /** Width and height in pixels. They set the shape of the box. */
  ratio: readonly [number, number];
};

export const homeImages = {
  solutionRag: { id: "IMG-01", src: "/images/home/solution-rag.webp", alt: "Assistant answering from company documents", ratio: [1440, 1080] },
  solutionCrm: { id: "IMG-02", src: "/images/home/solution-crm.webp", alt: "Sales pipeline screen", ratio: [1440, 1080] },
  solutionErp: { id: "IMG-03", src: "/images/home/solution-erp.webp", alt: "Orders and inventory screen", ratio: [1440, 1080] },
  solutionSaas: { id: "IMG-04", src: "/images/home/solution-saas.webp", alt: "Product on a laptop and a phone", ratio: [1440, 1080] },
  showreelPoster: { id: "IMG-05", src: "/videos/nora-poster.webp", alt: "Nora advertisement: 47 customers. One Nora.", ratio: [1920, 980] },
  clipAdvertisement: { id: "IMG-06", src: "/videos/ai-advertisement-poster.webp", alt: "Frame from an advertisement", ratio: [1080, 1920] },
  clipMotion: { id: "IMG-07", src: "/videos/motion-graphics-poster.webp", alt: "Frame from an animation", ratio: [1080, 1920] },
  clipFilm: { id: "IMG-08", src: "/videos/ai-film-poster.webp", alt: "Frame from a film", ratio: [1080, 1920] },
} satisfies Record<string, HomeImage>;
