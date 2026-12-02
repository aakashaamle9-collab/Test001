export type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "Master";

export type Product = {
  slug: string;
  name: string;
  description: string;
  altText: string;
  formats: string[];
  difficulty: Difficulty;
  isCustom?: boolean;
  productId: string;
  featured?: boolean;
  material?: string;
  tags?: string[];
};

export type Category = {
  slug: string;
  seoSlug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  relatedSlugs: string[];
  products: Product[];
};

const FORMATS = ["RLF", "STL", "DXF"];
const DIFFICULTIES: Difficulty[] = [
  "Intermediate",
  "Advanced",
  "Master",
  "Intermediate",
  "Advanced",
];

function makeCustom(prefix: string, categoryName: string, materialHint: string): Product {
  return {
    slug: "custom-design",
    name: "Custom Design — Upload Your Design",
    description: `Commission a bespoke ${categoryName.toLowerCase()} CNC design in Baner, Pune. Share your reference photo, sketch, or CAD drawing — Rachnakar Design Studio converts it into a precision CNC-carved piece in ${materialHint} or a machine-ready digital file.`,
    altText: `Custom CNC ${categoryName.toLowerCase()} design service on ${materialHint}, Baner Pune`,
    formats: ["RLF", "STL", "DXF", "AI", "PDF"],
    difficulty: "Master",
    isCustom: true,
    featured: true,
    material: materialHint,
    productId: `${prefix.replace(/\s+/g, "").toUpperCase().slice(0, 4)}-CUSTOM`,
    tags: ["custom", "bespoke", prefix.toLowerCase(), "pune"],
  };
}

function make(prefix: string, categoryName: string, materialA: string, materialB: string, names: string[]): Product[] {
  return names.map((name, i) => {
    const mat = i % 2 ? materialA : materialB;
    return {
      slug: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      name,
      description: `${name} — precision CNC-carved ${prefix.toLowerCase()} crafted by Rachnakar Design Studio in Baner, Pune. Available as finished woodwork on ${mat} or as a production-ready CNC file with clean toolpaths and hand-finished detailing.`,
      altText: `${name} — ${mat} ${categoryName.toLowerCase()} CNC woodwork design, Baner Pune`,
      formats: i % 3 === 0 ? [...FORMATS, "ArtCAM"] : FORMATS,
      difficulty: DIFFICULTIES[i % DIFFICULTIES.length],
      productId: `${prefix.replace(/\s+/g, "").toUpperCase().slice(0, 4)}-${String(i + 2).padStart(3, "0")}`,
      featured: i < 2,
      material: mat,
      tags: [prefix.toLowerCase(), "cnc", "pune", "hdhmr", "wood"],
    };
  });
}

function cat(opts: {
  slug: string;
  seoSlug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  prefix: string;
  materialA: string;
  materialB: string;
  relatedSlugs: string[];
  names: string[];
  includeCustom?: boolean;
}): Category {
  return {
    slug: opts.slug,
    seoSlug: opts.seoSlug,
    name: opts.name,
    seoTitle: opts.seoTitle,
    seoDescription: opts.seoDescription,
    tagline: opts.tagline,
    relatedSlugs: opts.relatedSlugs,
    products: [
      ...(opts.includeCustom === false
        ? []
        : [makeCustom(opts.prefix, opts.name, `${opts.materialA} / ${opts.materialB}`)]),
      ...make(opts.prefix, opts.name, opts.materialA, opts.materialB, opts.names),
    ],
  };
}

export const CATEGORIES: Category[] = [
  cat({
    slug: "main-single-doors",
    seoSlug: "cnc-main-doors-pune",
    name: "Main Single Doors",
    seoTitle: "CNC Carved Main Single Doors in Pune | Rachnakar",
    seoDescription:
      "Browse CNC carved teak & HDHMR main single doors in Baner, Pune. Peacock, Ganesha, Lotus Mandala & modern entrance door designs.",
    tagline: "Statement entrance doors — single panel",
    prefix: "Door",
    materialA: "Burma Teak / Sagwan",
    materialB: "HDHMR / Flush Door",
    relatedSlugs: ["double-main-doors", "running-borders-moldings", "corner-ornaments-brackets"],
    names: [
      "Royal Peacock Door",
      "Ganesha Heritage Door",
      "Floral Vine Door",
      "Maharaja Arch Door",
    ],
  }),
  cat({
    slug: "double-main-doors",
    seoSlug: "cnc-double-doors-pune",
    name: "Double Main Doors",
    seoTitle: "CNC Double Main Doors in Pune | Rachnakar Studio",
    seoDescription:
      "Symmetrical CNC carved double main doors in Baner, Pune for villas & bungalows. Teak wood & HDHMR entrances with hand finishing.",
    tagline: "Twin-panel grand entrances",
    prefix: "DoubleDoor",
    materialA: "Solid Teak / Mahogany",
    materialB: "HDHMR / Veneered Ply",
    relatedSlugs: ["main-single-doors", "corner-ornaments-brackets", "cnc-wall-panels"],
    names: [
      "Twin Peacock Double Door",
      "Royal Durbar Double Door",
      "Lotus Symmetry Door",
      "Mughal Garden Double Door",
    ],
  }),
  cat({
    slug: "cnc-signage",
    seoSlug: "cnc-signage-pune",
    name: "CNC Signage",
    seoTitle: "CNC Signage in Pune | Rachnakar Design Studio",
    seoDescription:
      "Explore five custom CNC signage designs in Baner, Pune, including carved cafe signs, hotel reception signs and wayfinding.",
    tagline: "Distinctive carved signs & wayfinding",
    prefix: "Signage",
    materialA: "Teak / Hardwood",
    materialB: "Acrylic / HDHMR",
    relatedSlugs: ["cnc-name-plates", "main-single-doors", "cnc-wall-panels"],
    includeCustom: false,
    names: [
      "Backlit 3D Carved Cafe Signage",
      "Boutique Hotel Reception Signage",
      "Carved Teak Directional Wayfinding Sign",
      "Heritage Restaurant Hanging Signboard",
      "Modern Minimalist Office Logo Signage",
    ],
  }),
  cat({
    slug: "cnc-name-plates",
    seoSlug: "cnc-name-plates-pune",
    name: "CNC Name Plates",
    seoTitle: "CNC Name Plates in Pune | Rachnakar Design Studio",
    seoDescription:
      "Browse five carved CNC name plate designs in Baner, Pune, from teak and brass to backlit acrylic and geometric jali.",
    tagline: "Personalised name plates & house signs",
    prefix: "Name Plate",
    materialA: "Teak / Brass",
    materialB: "Acrylic / HDHMR",
    relatedSlugs: ["cnc-signage", "main-single-doors", "running-borders-moldings"],
    includeCustom: false,
    names: [
      "Ganesha Carved Teak Home Name Plate",
      "Modern Fluted Wood and Brass Name Plate",
      "Royal Lotus and Peacock Heritage Name Plate",
      "Minimalist Backlit Acrylic and Wood Name Plate",
      "Geometric Jali Border Apartment Name Plate",
    ],
  }),
  cat({
    slug: "cnc-wall-panels",
    seoSlug: "cnc-wall-panels-pune",
    name: "Wall Panels",
    seoTitle: "CNC Wall Panels in Pune | Rachnakar Design Studio",
    seoDescription:
      "Explore CNC wall panels in Baner, Pune, with carved mountain, bamboo, lotus and geometric relief designs.",
    tagline: "Carved wall panels & reliefs",
    prefix: "Wall Panel",
    materialA: "HDHMR / MDF Board",
    materialB: "Teak / WPC Panel",
    relatedSlugs: ["3d-wall-panels", "temple-mandir-backdrops", "2d-jali-partitions"],
    names: [
      "Mountain Relief Panel",
      "Bamboo Forest Panel",
      "Carved Lotus Wall",
      "Geometric Pyramid Panel",
    ],
  }),
  cat({
    slug: "bed-headboards-legboards",
    seoSlug: "cnc-bed-headboards-pune",
    name: "Bed Headboards & Legboards",
    seoTitle: "CNC Bed Headboards & Legboards Pune | Rachnakar",
    seoDescription:
      "Explore five CNC carved wooden & HDHMR beds crafted in Baner, Pune, from royal carved teak to contemporary wave relief.",
    tagline: "Sculptural bed centrepieces",
    prefix: "Bed",
    materialA: "Teak / Walnut Wood",
    materialB: "HDHMR / MDF Board",
    relatedSlugs: ["cnc-wall-panels", "3d-wall-panels", "mirror-photo-frames"],
    includeCustom: false,
    names: [
      "Royal Maharaja Carved Teak King Bed",
      "Modern Fluted and Geometric Teak Platform Bed",
      "Peacock and Lotus Heritage Carved Bed",
      "Mughal Arch Four Poster Carved Bed",
      "Wave Relief Contemporary Luxury Bed",
    ],
  }),
  cat({
    slug: "temple-mandir-backdrops",
    seoSlug: "cnc-mandir-backdrops-pune",
    name: "Temple & Mandir Backdrops",
    seoTitle: "CNC Mandir & Temple Backdrops Pune | Rachnakar",
    seoDescription:
      "Devotional CNC carved mandir backdrops in Baner, Pune. Backlit Om Mandala, Ganesha, Krishna & Tirupati pooja panels in HDHMR & wood.",
    tagline: "Devotional backdrops & shrines",
    prefix: "Temple",
    materialA: "Solid Teak / Corian",
    materialB: "HDHMR / WPC Board",
    relatedSlugs: ["3d-god-statues", "2d-jali-partitions", "cnc-name-plates"],
    names: [
      "Om Mandala Backdrop",
      "Ganesha Aarti Backdrop",
      "Krishna Flute Backdrop",
      "Shiva Trishul Backdrop",
    ],
  }),
  cat({
    slug: "sofa-couch-carvings",
    seoSlug: "cnc-sofa-carvings-pune",
    name: "Sofa & Couch Carvings",
    seoTitle: "CNC Carved Sofa & Couch Frames Pune | Rachnakar",
    seoDescription:
      "Bespoke CNC sofa back, armrest & diwan wood carvings in Baner, Pune. Maharani, peacock, lotus & contemporary lounge motifs.",
    tagline: "Carved sofa backs, arms & legs",
    prefix: "Sofa",
    materialA: "Seasoned Teak Wood",
    materialB: "Mahogany / Beechwood",
    relatedSlugs: ["dining-tables-chairs", "3d-wall-panels", "running-borders-moldings"],
    names: [
      "Maharani Sofa Back",
      "Lotus Carved Armrest",
      "Floral Vine Couch Back",
      "Royal Peacock Sofa",
    ],
  }),
  cat({
    slug: "dining-tables-chairs",
    seoSlug: "cnc-dining-furniture-pune",
    name: "Dining Tables & Chairs",
    seoTitle: "CNC Carved Dining Tables & Chairs Pune | Rachnakar",
    seoDescription:
      "Precision CNC carved dining table tops, pedestals & banquet chair backs in Baner, Pune. Teak wood & HDHMR dining room accents.",
    tagline: "Carved dining sets & accents",
    prefix: "Dining",
    materialA: "Solid Teak / Walnut",
    materialB: "HDHMR / Hardwood",
    relatedSlugs: ["sofa-couch-carvings", "2d-jali-partitions", "cnc-wall-panels"],
    names: [
      "Mandala Centre Dining Top",
      "Carved Banquet Chair Back",
      "Peacock Throne Chair",
      "Lotus Dining Pedestal",
    ],
  }),
  cat({
    slug: "2d-jali-partitions",
    seoSlug: "cnc-jali-partitions-pune",
    name: "2D/2.5D Jali & Partition Screens",
    seoTitle: "CNC Jali & Partition Screens in Pune | Rachnakar",
    seoDescription:
      "CNC cut HDHMR, WPC, MDF & wood jali partition screens in Baner, Pune. Living room dividers, pooja jali & balcony lattice panels.",
    tagline: "Lattice screens & dividers",
    prefix: "Jali",
    materialA: "HDHMR / WPC Board",
    materialB: "MDF / Marine Plywood",
    relatedSlugs: ["3d-wall-panels", "temple-mandir-backdrops", "cnc-wall-panels"],
    names: [
      "Hexagonal Jali Screen",
      "Mandala Jali Partition",
      "Mughal Lattice Screen",
      "Floral Vine Jali",
    ],
  }),
  cat({
    slug: "3d-wall-panels",
    seoSlug: "3d-wall-panels-pune",
    name: "3D Wall Panels & Wave Textures",
    seoTitle: "3D CNC Wall Panels & Wave Textures Pune | Rachnakar",
    seoDescription:
      "Sculptural 3D CNC wave, fluted & relief wall panels in Baner, Pune. Precision routed HDHMR, MDF & teak feature walls for homes & offices.",
    tagline: "Sculptural feature walls",
    prefix: "Wall",
    materialA: "HDHMR / MDF Board",
    materialB: "Teak / WPC Panel",
    relatedSlugs: ["2d-jali-partitions", "cnc-wall-panels", "corner-ornaments-brackets"],
    names: [
      "Sand Dune Wave Panel",
      "3D Ripple Texture Panel",
      "Wave Cascade Wall",
      "Honeycomb Relief Panel",
    ],
  }),
  cat({
    slug: "corner-ornaments-brackets",
    seoSlug: "cnc-corner-ornaments-pune",
    name: "Corner Ornaments & Brackets",
    seoTitle: "CNC Corner Ornaments & Brackets Pune | Rachnakar",
    seoDescription:
      "Decorative CNC carved wooden brackets, corbels & corner ornaments in Baner, Pune for doors, arches, mandirs & heritage furniture.",
    tagline: "Decorative corners & brackets",
    prefix: "Corner",
    materialA: "Solid Teak / Beech",
    materialB: "HDHMR / Hardwood",
    relatedSlugs: ["running-borders-moldings", "main-single-doors", "cnc-signage"],
    names: [
      "Floral Corner Ornament",
      "Peacock Bracket",
      "Lotus Corner Carving",
      "Scrolled Acanthus Bracket",
    ],
  }),
  cat({
    slug: "running-borders-moldings",
    seoSlug: "cnc-wood-moldings-pune",
    name: "Running Borders & Moldings",
    seoTitle: "CNC Wood Borders & Moldings Pune | Rachnakar",
    seoDescription:
      "Explore five continuous CNC carved wood & HDHMR borders, beadings & trims in Baner, Pune for doors, walls and furniture.",
    tagline: "Continuous trim & moldings",
    prefix: "Border",
    materialA: "Solid Teak / Sagwan",
    materialB: "HDHMR / MDF Trim",
    relatedSlugs: ["corner-ornaments-brackets", "main-single-doors", "cnc-name-plates"],
    includeCustom: false,
    names: [
      "Royal Paisley Carved Teak Border",
      "Intricate Temple Floral Arch Border",
      "Modern 3D Geometric Braid Border",
      "Rope Twist and Beaded Heritage Border",
      "Lotus Bud and Scrollwork Panel Border",
    ],
  }),
  cat({
    slug: "mirror-photo-frames",
    seoSlug: "cnc-mirror-frames-pune",
    name: "Mirror & Photo Frames",
    seoTitle: "CNC Carved Mirror & Photo Frames Pune | Rachnakar",
    seoDescription:
      "Custom CNC carved wooden & HDHMR mirror and photo frames in Baner, Pune. Baroque, Mughal arch, sunburst & peacock designs.",
    tagline: "Carved frames for mirrors & art",
    prefix: "Frame",
    materialA: "Teak / Walnut Wood",
    materialB: "HDHMR / MDF Board",
    relatedSlugs: ["bed-headboards-legboards", "3d-wall-panels", "corner-ornaments-brackets"],
    names: [
      "Baroque Mirror Frame",
      "Peacock Photo Frame",
      "Lotus Carved Frame",
      "Mughal Arch Mirror Frame",
    ],
  }),
  cat({
    slug: "3d-god-statues",
    seoSlug: "3d-god-statues-pune",
    name: "3D God Statues & Religious Reliefs",
    seoTitle: "3D CNC God Statues & Reliefs Pune | Rachnakar",
    seoDescription:
      "Deep 3D CNC carved wooden deity reliefs in Baner, Pune — Ganesha, Krishna, Shiva, Lakshmi, Buddha, Ram Darbar & Tirupati Balaji.",
    tagline: "Sculptural deities & reliefs",
    prefix: "God",
    materialA: "Burma Teak / Rosewood",
    materialB: "Solid Hardwood / Corian",
    relatedSlugs: ["temple-mandir-backdrops", "main-single-doors", "cnc-name-plates"],
    names: [
      "Ganesha 3D Relief",
      "Krishna with Flute Relief",
      "Shiva Meditation Relief",
      "Lakshmi Lotus Relief",
    ],
  }),
];

export const findCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug || c.seoSlug === slug);

export const findCategoryBySeoSlug = (seoSlug: string) =>
  CATEGORIES.find((c) => c.seoSlug === seoSlug);

export const findProduct = (categorySlug: string, productSlug: string) => {
  const c = findCategory(categorySlug);
  if (!c) return null;
  const p = c.products.find((item) => item.slug === productSlug);
  return p ? { category: c, product: p } : null;
};

export const allProducts = () =>
  CATEGORIES.flatMap((c) => c.products.map((p) => ({ category: c, product: p })));

export const categoryPath = (c: Category) => `/${c.seoSlug}`;
export const productPath = (c: Category, p: Product) => `/${c.seoSlug}/${p.slug}`;
