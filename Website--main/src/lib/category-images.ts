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
  "cnc-signage": "backlit-3d-carved-cafe-signage",
  "cnc-name-plates": "ganesha-carved-teak-home-name-plate",
  "cnc-wall-panels": "mountain-relief-panel",
  "temple-mandir-backdrops": "om-mandala-backdrop",
  "sofa-couch-carvings": "maharani-sofa-back",
  "dining-tables-chairs": "mandala-centre-dining-top",
  "2d-jali-partitions": "hexagonal-jali-screen",
  "3d-wall-panels": "sand-dune-wave-panel",
  "corner-ornaments-brackets": "floral-corner-ornament",
  "running-borders-moldings": "royal-paisley-carved-teak-border",
  "mirror-photo-frames": "baroque-mirror-frame",
  "bed-headboards-legboards": "royal-maharaja-carved-teak-king-bed",
  "3d-god-statues": "ganesha-3d-relief",
};

const LANDSCAPE_CATEGORY_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "bed-headboards-legboards": { width: 800, height: 597 },
  "running-borders-moldings": { width: 800, height: 447 },
  "cnc-signage": { width: 800, height: 447 },
  "cnc-name-plates": { width: 800, height: 447 },
};

export function productImage(categorySlug: string, productSlug: string): ResponsiveImage {
  const base = `/images/${categorySlug}/${productSlug}`;
  const dimensions = LANDSCAPE_CATEGORY_DIMENSIONS[categorySlug] ?? {
    width: 800,
    height: 1071,
  };
  return {
    src: `${base}-800.webp`,
    src400: `${base}-400.webp`,
    src800: `${base}-800.webp`,
    src1600: `${base}-1600.webp`,
    srcSet: `${base}-400.webp 400w, ${base}-800.webp 800w, ${base}-1600.webp 1600w`,
    ...dimensions,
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
