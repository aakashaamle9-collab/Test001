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
      makeCustom(opts.prefix, opts.name, `${opts.materialA} / ${opts.materialB}`),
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
      "Browse 15 CNC carved teak & HDHMR main single doors in Baner, Pune. Peacock, Ganesha, Lotus Mandala & modern entrance door designs.",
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
      "Mughal Lattice Door",
      "Banyan Tree Door",
      "Lotus Mandala Door",
      "Geometric Modern Door",
      "Carved Elephant Door",
      "Krishna Leela Door",
      "Rajwadi Carved Door",
      "Minimal Slat Door",
      "Brass-Inlay Door",
      "Heritage Teak Door",
    ],
  }),
  cat({
    slug: "double-main-doors",
    seoSlug: "cnc-double-doors-pune",
    name: "Double Main Doors",
    seoTitle: "CNC Double Main Doors in Pune | Rachnakar Studio",
    seoDescription:
      "15 symmetrical CNC carved double main doors in Baner, Pune for villas & bungalows. Teak wood & HDHMR entrances with hand finishing.",
    tagline: "Twin-panel grand entrances",
    prefix: "DoubleDoor",
    materialA: "Solid Teak / Mahogany",
    materialB: "HDHMR / Veneered Ply",
    relatedSlugs: ["main-single-doors", "mandir-arches-pillars", "corner-ornaments-brackets"],
    names: [
      "Twin Peacock Double Door",
      "Royal Durbar Double Door",
      "Lotus Symmetry Door",
      "Mughal Garden Double Door",
      "Ganesh & Lakshmi Doors",
      "Vine Mirror Door",
      "Modern Geometric Pair",
      "Carved Eagle Doors",
      "Heritage Mahogany Pair",
      "Floral Burst Double Door",
      "Rajasthani Haveli Doors",
      "Bel Patra Double Door",
      "Sun & Moon Double Door",
      "Minimal Cathedral Pair",
    ],
  }),
  cat({
    slug: "bed-headboards-legboards",
    seoSlug: "cnc-bed-headboards-pune",
    name: "Bed Headboards & Legboards",
    seoTitle: "CNC Bed Headboards & Legboards Pune | Rachnakar",
    seoDescription:
      "Explore 15 CNC carved wooden & HDHMR bed headboards and legboards crafted in Baner, Pune. Royal crown, fluted & mandala bedroom designs.",
    tagline: "Sculptural bed centrepieces",
    prefix: "Bed",
    materialA: "Teak / Walnut Wood",
    materialB: "HDHMR / MDF Board",
    relatedSlugs: ["wardrobe-cabinet-shutters", "3d-wall-panels", "mirror-photo-frames"],
    names: [
      "Royal Crown Headboard",
      "Floral Cascade Headboard",
      "Mughal Arch Headboard",
      "Geometric Tufted Headboard",
      "Lotus Bloom Headboard",
      "Peacock Plume Headboard",
      "Wave Relief Headboard",
      "Modern Slat Headboard",
      "Carved Vine Legboard",
      "Minimal Curve Headboard",
      "Mandala Burst Headboard",
      "Tree of Life Headboard",
      "Damask Pattern Headboard",
      "Crescent Moon Headboard",
    ],
  }),
  cat({
    slug: "temple-mandir-backdrops",
    seoSlug: "cnc-mandir-backdrops-pune",
    name: "Temple & Mandir Backdrops",
    seoTitle: "CNC Mandir & Temple Backdrops Pune | Rachnakar",
    seoDescription:
      "15 devotional CNC carved mandir backdrops in Baner, Pune. Backlit Om Mandala, Ganesha, Krishna & Tirupati pooja panels in HDHMR & wood.",
    tagline: "Devotional backdrops & shrines",
    prefix: "Temple",
    materialA: "Solid Teak / Corian",
    materialB: "HDHMR / WPC Board",
    relatedSlugs: ["mandir-arches-pillars", "3d-god-statues", "2d-jali-partitions"],
    names: [
      "Om Mandala Backdrop",
      "Ganesha Aarti Backdrop",
      "Krishna Flute Backdrop",
      "Shiva Trishul Backdrop",
      "Lakshmi Lotus Backdrop",
      "Sai Baba Backdrop",
      "Tirupati Backdrop",
      "Ram Darbar Backdrop",
      "Hanuman Chalisa Backdrop",
      "Buddha Serenity Backdrop",
      "Jain Tirthankar Backdrop",
      "Gurudwara Backdrop",
      "Saraswati Veena Backdrop",
      "Surya Namaskar Backdrop",
    ],
  }),
  cat({
    slug: "mandir-arches-pillars",
    seoSlug: "cnc-mandir-arches-pillars-pune",
    name: "Mandir Arches & Pillars",
    seoTitle: "CNC Mandir Arches & Pillars Pune | Rachnakar",
    seoDescription:
      "Carved wooden & HDHMR mandir arches, toranas and temple pillars in Baner, Pune. Precision CNC craftsmanship for home pooja rooms.",
    tagline: "Carved arches, toranas & columns",
    prefix: "Arch",
    materialA: "Burma Teak / Sagwan",
    materialB: "HDHMR / Marine Ply",
    relatedSlugs: ["temple-mandir-backdrops", "3d-god-statues", "corner-ornaments-brackets"],
    names: [
      "Carved Torana Arch",
      "Mughal Cusped Arch",
      "Lotus Column Pair",
      "Banana Leaf Torana",
      "Bell-Hanging Arch",
      "Floral Twin Pillars",
      "Conch Shankh Arch",
      "Peacock Torana",
      "Minimal Temple Pillars",
      "Carved Elephant Pillars",
      "Vine-Wrapped Columns",
      "Mandala Crown Arch",
      "Bel Patra Torana",
      "Royal Bracket Arch",
    ],
  }),
  cat({
    slug: "sofa-couch-carvings",
    seoSlug: "cnc-sofa-carvings-pune",
    name: "Sofa & Couch Carvings",
    seoTitle: "CNC Carved Sofa & Couch Frames Pune | Rachnakar",
    seoDescription:
      "15 bespoke CNC sofa back, armrest & diwan wood carvings in Baner, Pune. Maharani, peacock, lotus & contemporary lounge motifs.",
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
      "Minimal Wave Sofa Back",
      "Mughal Garden Couch",
      "Carved Diwan Back",
      "Heritage Throne Back",
      "Bell-Curve Sofa Back",
      "Damask Pattern Sofa",
      "Modern Geometric Couch",
      "Tufted Lattice Back",
      "Vine Cascade Couch",
      "Royal Crown Sofa",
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
    relatedSlugs: ["sofa-couch-carvings", "2d-jali-partitions", "ceiling-roses-mandalas"],
    names: [
      "Mandala Centre Dining Top",
      "Carved Banquet Chair Back",
      "Peacock Throne Chair",
      "Lotus Dining Pedestal",
      "Heritage Round Dining Top",
      "Modern Wave Chair Back",
      "Geometric Inlay Dining Top",
      "Royal Carved Chair",
      "Floral Vine Bench Back",
      "Mughal Arch Chair Pair",
      "Minimal Slat Dining Set",
      "Carved Pedestal Base",
      "Bel Patra Dining Top",
      "Heritage High-Back Chair",
    ],
  }),
  cat({
    slug: "2d-jali-partitions",
    seoSlug: "cnc-jali-partitions-pune",
    name: "2D/2.5D Jali & Partition Screens",
    seoTitle: "CNC Jali & Partition Screens in Pune | Rachnakar",
    seoDescription:
      "15 CNC cut HDHMR, WPC, MDF & wood jali partition screens in Baner, Pune. Living room dividers, pooja jali & balcony lattice panels.",
    tagline: "Lattice screens & dividers",
    prefix: "Jali",
    materialA: "HDHMR / WPC Board",
    materialB: "MDF / Marine Plywood",
    relatedSlugs: ["3d-wall-panels", "temple-mandir-backdrops", "wardrobe-cabinet-shutters"],
    names: [
      "Hexagonal Jali Screen",
      "Mandala Jali Partition",
      "Mughal Lattice Screen",
      "Floral Vine Jali",
      "Geometric Modern Jali",
      "Peacock Jali Panel",
      "Lotus Bloom Jali",
      "Arabesque Lattice Screen",
      "Tree of Life Jali",
      "Star Burst Jali",
      "Bel Patra Jali",
      "Modern Wave Jali",
      "Heritage Carved Screen",
      "Damask Jali Divider",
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
    relatedSlugs: ["2d-jali-partitions", "ceiling-roses-mandalas", "wardrobe-cabinet-shutters"],
    names: [
      "Sand Dune Wave Panel",
      "3D Ripple Texture Panel",
      "Mountain Relief Panel",
      "Bamboo Forest Panel",
      "Mandala 3D Wall",
      "Carved Lotus Wall",
      "Geometric Pyramid Panel",
      "Wave Cascade Wall",
      "Honeycomb Relief Panel",
      "Floral Burst Wall",
      "Origami Fold Panel",
      "Modern Diamond Texture",
      "Bel Patra Relief Wall",
      "Heritage Carved Wall",
    ],
  }),
  cat({
    slug: "ceiling-roses-mandalas",
    seoSlug: "cnc-ceiling-mandalas-pune",
    name: "Ceiling Roses & Mandalas",
    seoTitle: "CNC Ceiling Roses & Mandalas Pune | Rachnakar",
    seoDescription:
      "15 ornamental CNC carved ceiling roses & mandala medallions in Baner, Pune. Custom HDHMR, MDF & teak centrepieces for living & pooja ceilings.",
    tagline: "Ornamental ceiling centrepieces",
    prefix: "Ceiling",
    materialA: "HDHMR / MDF Board",
    materialB: "Teak / WPC Board",
    relatedSlugs: ["3d-wall-panels", "running-borders-moldings", "corner-ornaments-brackets"],
    names: [
      "Royal Mandala Ceiling Rose",
      "Lotus Bloom Rose",
      "Peacock Plume Mandala",
      "Sunburst Ceiling Rose",
      "Mughal Garden Mandala",
      "Geometric Star Rose",
      "Floral Vine Rose",
      "Bel Patra Mandala",
      "Heritage Rosette",
      "Minimal Concentric Rose",
      "Damask Ceiling Rose",
      "Carved Cherub Rose",
      "Sacred Geometry Mandala",
      "Wave Spiral Rose",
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
    relatedSlugs: ["running-borders-moldings", "mandir-arches-pillars", "main-single-doors"],
    names: [
      "Floral Corner Ornament",
      "Peacock Bracket",
      "Lotus Corner Carving",
      "Scrolled Acanthus Bracket",
      "Mughal Corner Motif",
      "Bel Patra Corner",
      "Carved Cherub Corner",
      "Geometric Bracket",
      "Vine Cascade Corner",
      "Royal Crown Bracket",
      "Bell-Hanging Bracket",
      "Heritage Carved Corner",
      "Minimal Curve Bracket",
      "Damask Corner",
    ],
  }),
  cat({
    slug: "running-borders-moldings",
    seoSlug: "cnc-wood-moldings-pune",
    name: "Running Borders & Moldings",
    seoTitle: "CNC Wood Borders & Moldings Pune | Rachnakar",
    seoDescription:
      "15 continuous CNC carved wood & HDHMR running borders, beadings & trims in Baner, Pune for doors, walls, ceilings & furniture.",
    tagline: "Continuous trim & moldings",
    prefix: "Border",
    materialA: "Solid Teak / Sagwan",
    materialB: "HDHMR / MDF Trim",
    relatedSlugs: ["corner-ornaments-brackets", "main-single-doors", "ceiling-roses-mandalas"],
    names: [
      "Floral Vine Border",
      "Greek Key Molding",
      "Bel Patra Running Border",
      "Acanthus Leaf Molding",
      "Geometric Chain Border",
      "Peacock Feather Border",
      "Lotus Petal Border",
      "Mughal Arch Molding",
      "Wave Crest Border",
      "Bell-Hanging Border",
      "Damask Trim Molding",
      "Heritage Carved Border",
      "Minimal Reed Molding",
      "Sun Ray Border",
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
      "Royal Crown Frame",
      "Floral Cascade Frame",
      "Geometric Modern Frame",
      "Bel Patra Photo Frame",
      "Heritage Carved Frame",
      "Minimal Beaded Frame",
      "Damask Mirror Frame",
      "Cherub Carved Frame",
      "Sunburst Mirror Frame",
      "Vine Twin Frame",
    ],
  }),
  cat({
    slug: "wardrobe-cabinet-shutters",
    seoSlug: "cnc-wardrobe-shutters-pune",
    name: "Wardrobe & Cabinet Shutter Panels",
    seoTitle: "CNC Wardrobe & Cabinet Shutters Pune | Rachnakar",
    seoDescription:
      "15 CNC routed HDHMR & wooden modular wardrobe shutters and cabinet doors in Baner, Pune. Fluted, jali, mandala & modern geometric panels.",
    tagline: "Carved shutters & cabinet fronts",
    prefix: "Shutter",
    materialA: "HDHMR Board (18mm)",
    materialB: "Marine Ply / Teak",
    relatedSlugs: ["bed-headboards-legboards", "2d-jali-partitions", "3d-wall-panels"],
    names: [
      "Mughal Lattice Shutter",
      "Floral Vine Shutter",
      "Geometric Modern Shutter",
      "Mandala Bloom Shutter",
      "Peacock Plume Shutter",
      "Lotus Carved Shutter",
      "Minimal Reed Shutter",
      "Heritage Carved Shutter",
      "Damask Pattern Shutter",
      "Bel Patra Shutter",
      "Wave Texture Shutter",
      "Royal Carved Shutter",
      "Tree of Life Shutter",
      "Mirror-Inlay Shutter",
    ],
  }),
  cat({
    slug: "3d-god-statues",
    seoSlug: "3d-god-statues-pune",
    name: "3D God Statues & Religious Reliefs",
    seoTitle: "3D CNC God Statues & Reliefs Pune | Rachnakar",
    seoDescription:
      "15 deep 3D CNC carved wooden deity reliefs in Baner, Pune — Ganesha, Krishna, Shiva, Lakshmi, Buddha, Ram Darbar & Tirupati Balaji.",
    tagline: "Sculptural deities & reliefs",
    prefix: "God",
    materialA: "Burma Teak / Rosewood",
    materialB: "Solid Hardwood / Corian",
    relatedSlugs: ["temple-mandir-backdrops", "mandir-arches-pillars", "main-single-doors"],
    names: [
      "Ganesha 3D Relief",
      "Krishna with Flute Relief",
      "Shiva Meditation Relief",
      "Lakshmi Lotus Relief",
      "Saraswati Veena Relief",
      "Hanuman Standing Relief",
      "Buddha Serene Relief",
      "Sai Baba Relief",
      "Durga Mahishasura Relief",
      "Ram Darbar Relief",
      "Tirupati Balaji Relief",
      "Jain Tirthankar Relief",
      "Guru Nanak Relief",
      "Radha Krishna Relief",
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
