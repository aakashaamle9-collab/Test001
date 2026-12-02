import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CATEGORIES, allProducts } from "@/lib/catalogue";
import { categoryImage } from "@/lib/category-images";
import { ProductCard } from "@/components/site/ProductCard";
import { ImageLightbox } from "@/components/site/ImageLightbox";
import { SeoHead, buildBreadcrumbSchema } from "@/components/site/SeoHead";
import { Reveal } from "@/components/motion/Reveal";

export default function ProductsIndexPage() {
  const [q, setQ] = useState("");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption: string } | null>(
    null,
  );

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return allProducts().filter(
      ({ category, product }) =>
        product.name.toLowerCase().includes(needle) ||
        category.name.toLowerCase().includes(needle) ||
        product.tags?.some((t) => t.includes(needle)),
    );
  }, [q]);

  const isSearching = q.trim().length > 0;

  return (
    <>
      <SeoHead
        title="CNC Woodwork Catalogue (225 Designs) | Rachnakar Pune"
        description="Browse 225 CNC woodwork & HDHMR designs across 15 categories in Baner, Pune — doors, mandirs, jali screens, 3D wall panels & furniture."
        path="/products"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Catalogue", path: "/products" },
        ])}
      />

      <Reveal as="section" variant="fade-up" className="container-page pt-32 pb-12">
        <nav
          aria-label="Breadcrumb"
          className="text-xs uppercase tracking-[0.22em] text-cream/70 mb-8"
        >
          <Link to="/" className="hover:text-copper-light">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-cream/90">Catalogue</span>
        </nav>

        <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
          Catalogue
        </span>
        <h1 className="mt-4 font-display text-balance text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-cream max-w-4xl">
          225 CNC-ready designs across 15 categories.
        </h1>
        <p className="mt-6 max-w-2xl text-cream/80 text-lg leading-relaxed">
          Every design is crafted for solid wood, HDHMR, MDF &amp; plywood — available as finished
          woodwork in Pune or in RLF, STL &amp; DXF CNC formats. Tap any thumbnail to inspect
          full-size detail.
        </p>
      </Reveal>

      <section className="container-page pb-16">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center border-t border-b border-border/60 py-5">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="catalogue-search" className="sr-only">
              Search CNC designs
            </label>
            <input
              id="catalogue-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search designs, categories, motifs..."
              className="w-full min-h-[44px] bg-transparent border border-border/70 rounded-full px-5 py-3 text-sm text-cream placeholder:text-cream/55 focus:outline-none focus:border-copper-light transition-colors"
            />
          </div>
          {isSearching && (
            <button
              type="button"
              onClick={() => setQ("")}
              className="min-h-[44px] self-start sm:self-auto px-4 text-xs uppercase tracking-[0.16em] text-copper-light hover:text-cream transition-colors"
            >
              Clear / Back to categories
            </button>
          )}
        </div>

        {!isSearching && (
          <>
            <nav aria-label="Jump to category" className="mt-6 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  to="/products/$category"
                  params={{ category: c.slug }}
                  className="min-h-[40px] inline-flex items-center rounded-full border border-border/70 px-4 py-2 text-xs text-cream/80 hover:border-copper-light hover:text-copper-light transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </nav>

            <div className="mt-12 mb-6">
              <h2 className="font-display text-3xl sm:text-4xl text-cream">
                Browse all categories
              </h2>
              <p className="mt-2 text-sm text-cream/70">
                Choose a collection to explore its designs.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CATEGORIES.map((c, idx) => {
                const image = categoryImage(c.slug, 600);
                return (
                  <Link
                    key={c.slug}
                    to="/products/$category"
                    params={{ category: c.slug }}
                    className="group overflow-hidden rounded-2xl border border-border/60 bg-card/40 hover:border-copper/60 transition-colors"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-walnut">
                      <img
                        src={image.src}
                        alt={`${c.name} CNC woodwork designs`}
                        loading={idx < 3 ? "eager" : "lazy"}
                        decoding="async"
                        width={600}
                        height={450}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-walnut-deep/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl text-cream group-hover:text-copper-light transition-colors">
                        {c.name}
                      </h3>
                      <p className="mt-1 text-sm text-cream/70">{c.tagline}</p>
                      <div className="mt-5 flex items-center justify-between gap-3 text-xs">
                        <span className="text-cream/70">{c.products.length} designs</span>
                        <span className="text-copper-light">Open category →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </section>

      {isSearching && (
        <section className="container-page pb-32">
          <div className="text-xs uppercase tracking-[0.22em] text-cream/70 mb-6">
            {items.length} design{items.length === 1 ? "" : "s"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map(({ category, product }) => (
              <ProductCard
                key={`${category.slug}-${product.slug}`}
                category={category}
                product={product}
                onOpenLightbox={setLightbox}
              />
            ))}
          </div>

          {items.length === 0 && (
            <p className="text-center text-cream/75 py-20">No designs match your search.</p>
          )}
        </section>
      )}

      <section className="container-page pb-32">
        <div className="rounded-3xl border border-border/60 bg-card/40 p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-cream">Don't see what you need?</h2>
          <p className="mt-3 text-cream/75 max-w-xl mx-auto">
            Send us a reference image, sketch or CAD file — we'll convert it into a production-ready
            CNC design or carve it for your Pune home.
          </p>
          <Link
            to="/cnc-main-doors-pune/custom-design"
            className="mt-8 inline-flex items-center gap-2 min-h-[48px] rounded-full bg-copper text-walnut-deep px-7 py-3.5 font-medium hover:bg-copper-light transition-colors"
          >
            Start a custom project →
          </Link>
        </div>
      </section>

      <ImageLightbox
        open={Boolean(lightbox)}
        src={lightbox?.src ?? ""}
        alt={lightbox?.alt ?? ""}
        caption={lightbox?.caption}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}
