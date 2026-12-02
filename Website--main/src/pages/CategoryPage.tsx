import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CATEGORIES, categoryPath, type Category, type Product } from "@/lib/catalogue";
import { categoryImage } from "@/lib/category-images";
import { ProductCard } from "@/components/site/ProductCard";
import { ImageLightbox } from "@/components/site/ImageLightbox";
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildCategoryServiceSchema,
} from "@/components/site/SeoHead";

export default function CategoryPage({ category }: { category: Category }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption: string } | null>(
    null,
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = grid.querySelectorAll(":scope > *");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 70, scale: 0.9, filter: "blur(14px)", rotateX: 12 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        rotateX: 0,
        duration: 1.0,
        ease: "expo.out",
        stagger: { each: 0.05, from: "start" },
      },
    );
  }, [category.slug]);

  const cover = categoryImage(category.slug);
  const path = categoryPath(category);
  const relatedCategories = category.relatedSlugs
    .map((slug) => CATEGORIES.find((c) => c.slug === slug))
    .filter((c): c is Category => Boolean(c));

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={path}
        image={cover.src800}
        imageAlt={`${category.name} — CNC woodwork by Rachnakar Design Studio, Baner Pune`}
        jsonLd={[
          buildCategoryServiceSchema({
            name: category.name,
            description: category.seoDescription,
            path,
            image: cover.src800,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Catalogue", path: "/products" },
            { name: category.name, path },
          ]),
        ]}
      />

      <section className="container-page pt-32 pb-16">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.22em] text-cream/70 mb-8">
          <Link to="/" className="hover:text-copper-light">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/products" className="hover:text-copper-light">
            Catalogue
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-cream/90">{category.name}</span>
        </nav>

        <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
          Baner, Pune Collection
        </span>
        <h1 className="mt-4 font-display text-balance text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-cream max-w-4xl">
          {category.name}
        </h1>
        <p className="mt-5 max-w-2xl text-cream/80 text-lg">
          {category.tagline}. Tap any thumbnail below to inspect the full-resolution carving detail,
          or open a design for specifications and WhatsApp ordering.
        </p>
      </section>

      <section className="container-page pb-32">
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {category.products.map((product: Product) => (
            <ProductCard
              key={product.slug}
              category={category}
              product={product}
              onOpenLightbox={setLightbox}
            />
          ))}
        </div>
      </section>

      {/* Meaningful internal links to complementary categories */}
      {relatedCategories.length > 0 && (
        <section className="container-page pb-16 border-t border-border/40 pt-20">
          <h2 className="font-display text-3xl text-cream mb-4">Pairs well with {category.name}</h2>
          <p className="text-sm text-cream/75 mb-8 max-w-2xl">
            Homeowners and interior designers in Baner, Aundh, Balewadi, and Wakad often combine{" "}
            {category.name.toLowerCase()} with these complementary CNC woodwork collections:
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.slug}
                to={categoryPath(rel)}
                className="group rounded-2xl border border-border/60 bg-card/40 p-6 hover:border-copper/60 transition-colors"
              >
                <h3 className="font-display text-xl text-cream group-hover:text-copper-light transition-colors">
                  {rel.name}
                </h3>
                <p className="mt-2 text-sm text-cream/75">{rel.tagline}.</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-32 border-t border-border/40 pt-16">
        <h2 className="font-display text-3xl text-cream mb-8">Explore all collections</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
            <Link
              key={c.slug}
              to={categoryPath(c)}
              className="inline-flex items-center min-h-[44px] text-xs px-4 py-2 rounded-full border border-border/70 text-cream/80 hover:border-copper-light hover:text-copper-light transition-colors"
            >
              {c.name}
            </Link>
          ))}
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
