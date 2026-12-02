export type ResponsiveImage = {
  src: string;
  src400: string;
  src800: string;
  src1600: string;
  srcSet: string;
  width: number;
  height: number;
};

export const LOGO_IMAGE = {
  src: "/images/logo-256.webp",
  src256: "/images/logo-256.webp",
  src512: "/images/logo-512.webp",
  srcSet: "/images/logo-256.webp 256w, /images/logo-512.webp 512w",
  width: 512,
  height: 485,
};

export const HERO_POSTER = {
  src: "/images/hero-poster-1600.webp",
  srcSet: "/images/hero-poster-800.webp 800w, /images/hero-poster-1600.webp 1600w",
  width: 1600,
  height: 900,
};

const CATEGORY_COVER_PRODUCT: Record<string, string> = {
  "main-single-doors": "royal-peacock-door",
  "double-main-doors": "twin-peacock-double-door",
  "bed-headboards-legboards": "royal-crown-headboard",
  "temple-mandir-backdrops": "om-mandala-backdrop",
  "mandir-arches-pillars": "carved-torana-arch",
  "sofa-couch-carvings": "maharani-sofa-back",
  "dining-tables-chairs": "mandala-centre-dining-top",
  "2d-jali-partitions": "hexagonal-jali-screen",
  "3d-wall-panels": "sand-dune-wave-panel",
  "ceiling-roses-mandalas": "royal-mandala-ceiling-rose",
  "corner-ornaments-brackets": "floral-corner-ornament",
  "running-borders-moldings": "floral-vine-border",
  "mirror-photo-frames": "baroque-mirror-frame",
  "wardrobe-cabinet-shutters": "mughal-lattice-shutter",
  "3d-god-statues": "ganesha-3d-relief",
};

export function productImage(categorySlug: string, productSlug: string): ResponsiveImage {
  const base = `/images/${categorySlug}/${productSlug}`;
  return {
    src: `${base}-800.webp`,
    src400: `${base}-400.webp`,
    src800: `${base}-800.webp`,
    src1600: `${base}-1600.webp`,
    srcSet: `${base}-400.webp 400w, ${base}-800.webp 800w, ${base}-1600.webp 1600w`,
    width: 800,
    height: 1071,
  };
}

export function categoryImage(categorySlug: string, requestedWidth = 800): ResponsiveImage {
  const prod = CATEGORY_COVER_PRODUCT[categorySlug] ?? "custom-design";
  const image = productImage(categorySlug, prod);
  const src =
    requestedWidth <= 400 ? image.src400 : requestedWidth <= 800 ? image.src800 : image.src1600;
  return { ...image, src };
}

export function workImage(stem: "work-temple" | "work-door" | "work-panel" | "work-sign"): ResponsiveImage {
  const base = `/images/work/${stem}`;
  return {
    src: `${base}-800.webp`,
    src400: `${base}-400.webp`,
    src800: `${base}-800.webp`,
    src1600: `${base}-1600.webp`,
    srcSet: `${base}-400.webp 400w, ${base}-800.webp 800w, ${base}-1600.webp 1600w`,
    width: 800,
    height: 1000,
  };
}
