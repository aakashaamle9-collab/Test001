import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { categoryPath, productPath, type Category, type Product } from "@/lib/catalogue";
import { productBuyUrl, siteUrl, SITE_DOMAIN } from "@/lib/whatsapp";
import { productImage } from "@/lib/category-images";
import { ImageLightbox } from "@/components/site/ImageLightbox";
import { SeoHead, buildBreadcrumbSchema } from "@/components/site/SeoHead";

export default function ProductDetailPage({
  category,
  product,
}: {
  category: Category;
  product: Product;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const catHref = categoryPath(category);
  const prodHref = productPath(category, product);
  const buy = productBuyUrl({
    productName: product.name,
    categoryName: category.name,
    productId: product.productId,
    url: siteUrl(prodHref),
    isCustom: product.isCustom,
  });

  const related = category.products.filter((p: Product) => p.slug !== product.slug).slice(0, 4);
  const img = productImage(category.slug, product.slug);

  const shortTitle =
    `${product.name} | Rachnakar Pune`.length <= 60
      ? `${product.name} | Rachnakar Pune`
      : `${product.name.slice(0, 40)}… | Rachnakar`;

  const metaDesc =
    product.description.length <= 158
      ? product.description
      : `${product.description.slice(0, 155)}...`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.productId,
    image: `${SITE_DOMAIN}${img.src800}`,
    category: category.name,
    material: product.material ?? "Solid Wood / HDHMR",
    brand: {
      "@type": "Brand",
      name: "Rachnakar Design Studio",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_DOMAIN}${prodHref}`,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      areaServed: "Pune, Maharashtra, India",
    },
  };

  return (
    <>
      <SeoHead
        title={shortTitle}
        description={metaDesc}
        path={prodHref}
        image={img.src800}
        imageAlt={product.altText}
        type="product"
        jsonLd={[
          productSchema,
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Catalogue", path: "/products" },
            { name: category.name, path: catHref },
            { name: product.name, path: prodHref },
          ]),
        ]}
      />

      <section className="container-page pt-32 pb-16">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.22em] text-cream/70 mb-8 flex flex-wrap items-center gap-y-2">
          <Link to="/" className="hover:text-copper-light">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/products" className="hover:text-copper-light">
            Catalogue
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to={catHref} className="hover:text-copper-light">
            {category.name}
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-cream/90">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="grid gap-4">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full-size image of ${product.name}`}
              className="relative aspect-[4/3] w-full rounded-3xl border border-border/60 overflow-hidden bg-walnut cursor-zoom-in group"
            >
              <img
                src={img.src800}
                srcSet={img.srcSet}
                sizes="(max-width: 1024px) 92vw, 55vw"
                alt={product.altText}
                loading="eager"
                decoding="async"
                width={img.width}
                height={img.height}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-background/80 backdrop-blur px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-cream/90 border border-border/70">
                Tap for full size
              </span>
            </button>

            <div className="grid grid-cols-3 gap-4">
              {related.slice(0, 3).map((sibling) => {
                const sImg = productImage(category.slug, sibling.slug);
                return (
                  <Link
                    key={sibling.slug}
                    to={productPath(category, sibling)}
                    className="group relative aspect-square rounded-2xl border border-border/60 bg-card/40 overflow-hidden hover:border-copper/60 transition-colors"
                  >
                    <img
                      src={sImg.src400}
                      srcSet={sImg.srcSet}
                      sizes="(max-width: 640px) 30vw, 18vw"
                      alt={sibling.altText}
                      loading="lazy"
                      decoding="async"
                      width={sImg.width}
                      height={sImg.height}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Info */}
          <div className="lg:sticky lg:top-28 self-start">
            <span className="text-[0.65rem] uppercase tracking-[0.32em] text-copper-light/85">
              {category.name}
            </span>
            <h1 className="mt-3 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
              {product.name}
            </h1>
            <p className="mt-5 text-cream/80 leading-relaxed">{product.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px bg-border/40 rounded-2xl overflow-hidden border border-border/40 text-sm">
              <Spec label="Product ID" value={product.productId} />
              <Spec label="Difficulty" value={product.difficulty} />
              <Spec label="Formats" value={product.formats.join(" · ")} />
              <Spec label="Material" value={product.material ?? "Wood / HDHMR / MDF"} />
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] rounded-full bg-copper text-walnut-deep px-7 py-3.5 font-medium hover:bg-copper-light transition-colors"
              >
                {product.isCustom ? "Send Your Design" : "Order on WhatsApp"}
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="tel:+919284400646"
                className="inline-flex items-center gap-2 min-h-[48px] rounded-full border border-border/70 px-6 py-3.5 text-cream/90 hover:border-copper-light hover:text-copper-light transition-colors"
              >
                Call +91 92844 00646
              </a>
              <Link
                to={catHref}
                className="inline-flex items-center gap-2 min-h-[48px] rounded-full border border-border/70 px-6 py-3.5 text-cream/85 hover:border-copper-light hover:text-copper-light transition-colors"
              >
                Back to {category.name}
              </Link>
            </div>

            <ul className="mt-10 grid gap-2 text-sm text-cream/75">
              {[
                "Available as finished CNC woodwork in Pune or digital CNC file",
                "Precision routed on solid teak, HDHMR, MDF, WPC & marine ply",
                "Tuned for V-bit, ball-nose & flat end mills with hand-finished detailing",
                "Free file revision within scope — Baner, Aundh, Balewadi & Wakad delivery",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="text-copper-light" aria-hidden="true">◆</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page pb-32 border-t border-border/40 pt-20">
        <h2 className="font-display text-3xl text-cream mb-8">More in {category.name}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((p: Product) => {
            const pImg = productImage(category.slug, p.slug);
            return (
              <Link
                key={p.slug}
                to={productPath(category, p)}
                className="group rounded-2xl border border-border/60 bg-card/40 overflow-hidden hover:border-copper/60 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-walnut">
                  <img
                    src={pImg.src400}
                    srcSet={pImg.srcSet}
                    sizes="(max-width: 640px) 46vw, 24vw"
                    alt={p.altText}
                    loading="lazy"
                    decoding="async"
                    width={pImg.width}
                    height={pImg.height}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="font-display text-cream group-hover:text-copper-light transition-colors">
                    {p.name}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <ImageLightbox
        open={lightboxOpen}
        src={img.src1600}
        alt={product.altText}
        caption={`${product.name} — ${category.name} (${product.material ?? "CNC Woodwork"})`}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background/60 p-4">
      <dt className="text-[0.65rem] uppercase tracking-[0.28em] text-copper-light/85">{label}</dt>
      <dd className="mt-1 text-cream">{value}</dd>
    </div>
  );
}
