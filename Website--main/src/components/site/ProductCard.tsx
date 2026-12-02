import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { productPath, type Category, type Product } from "@/lib/catalogue";
import { productBuyUrl, siteUrl } from "@/lib/whatsapp";
import { productImage } from "@/lib/category-images";

gsap.registerPlugin(ScrollTrigger);

export function ProductCard({
  category,
  product,
  onOpenLightbox,
}: {
  category: Category;
  product: Product;
  onOpenLightbox?: (opts: { src: string; alt: string; caption: string }) => void;
}) {
  const href = productPath(category, product);
  const buy = productBuyUrl({
    productName: product.name,
    categoryName: category.name,
    productId: product.productId,
    url: siteUrl(href),
    isCustom: product.isCustom,
  });
  const ref = useRef<HTMLElement>(null);
  const qxRef = useRef<((v: number) => void) | null>(null);
  const qyRef = useRef<((v: number) => void) | null>(null);
  const qzRef = useRef<((v: number) => void) | null>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const pointerFrameRef = useRef(0);
  const pointerPositionRef = useRef({ x: 0, y: 0 });
  const img = productImage(category.slug, product.slug);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    qxRef.current = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "expo.out" });
    qyRef.current = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "expo.out" });
    qzRef.current = gsap.quickTo(el, "y", { duration: 0.6, ease: "expo.out" });
    return () => {
      if (pointerFrameRef.current) window.cancelAnimationFrame(pointerFrameRef.current);
    };
  }, []);

  useEffect(() => {
    const root = imgWrapRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const cover = root.querySelector<HTMLElement>("[data-pc-cover]");
    const image = root.querySelector<HTMLElement>("[data-pc-img]");
    if (!cover || !image) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
        defaults: { ease: "expo.out" },
      });
      tl.fromTo(cover, { yPercent: 0 }, { yPercent: -101, duration: 1.2 }).fromTo(
        image,
        { scale: 1.35, filter: "blur(10px)" },
        { scale: 1, filter: "blur(0px)", duration: 1.4 },
        "<",
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    pointerPositionRef.current = { x: e.clientX, y: e.clientY };
    if (pointerFrameRef.current) return;
    pointerFrameRef.current = window.requestAnimationFrame(() => {
      pointerFrameRef.current = 0;
      const { x, y } = pointerPositionRef.current;
      const r = el.getBoundingClientRect();
      const px = (x - r.left) / r.width;
      const py = (y - r.top) / r.height;
      qyRef.current?.((0.5 - py) * 10);
      qxRef.current?.((px - 0.5) * 12);
      qzRef.current?.(-6);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
  };
  const onLeave = () => {
    if (pointerFrameRef.current) window.cancelAnimationFrame(pointerFrameRef.current);
    pointerFrameRef.current = 0;
    qxRef.current?.(0);
    qyRef.current?.(0);
    qzRef.current?.(0);
  };

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ perspective: 1100 }}
      className="rk-tilt group relative flex flex-col rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm overflow-hidden hover:shadow-[var(--shadow-copper)] hover:border-copper/60"
    >
      <div ref={imgWrapRef} className="block aspect-[4/3] overflow-hidden bg-walnut relative">
        {onOpenLightbox ? (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                src: img.src1600,
                alt: product.altText,
                caption: `${product.name} — ${category.name} (${product.material ?? "CNC Woodwork"})`,
              })
            }
            aria-label={`View full-size photo of ${product.name}`}
            className="block h-full w-full cursor-zoom-in text-left"
          >
            <img
              data-pc-img
              src={img.src400}
              srcSet={img.srcSet}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
              alt={product.altText}
              loading="lazy"
              decoding="async"
              width={img.width}
              height={img.height}
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              style={{ willChange: "transform, filter" }}
            />
          </button>
        ) : (
          <Link to={href} className="block h-full w-full">
            <img
              data-pc-img
              src={img.src400}
              srcSet={img.srcSet}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
              alt={product.altText}
              loading="lazy"
              decoding="async"
              width={img.width}
              height={img.height}
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              style={{ willChange: "transform, filter" }}
            />
          </Link>
        )}
        <span
          aria-hidden="true"
          data-pc-cover
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.62 0.085 55) 0%, oklch(0.15 0.018 50) 100%)",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-walnut-deep/40 via-transparent to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-1/2 -top-1/2 h-[200%] w-[60%] rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[260%] transition-all duration-[1100ms] ease-out"
        />
      </div>

      <div className="rk-tilt-inner flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-cream">
            <Link to={href} className="hover:text-copper-light transition-colors">
              {product.name}
            </Link>
          </h3>
          <span className="shrink-0 text-[0.65rem] uppercase tracking-[0.2em] text-copper-light/85 border border-border/70 rounded-full px-2 py-0.5">
            {product.difficulty}
          </span>
        </div>
        <p className="mt-2 text-sm text-cream/75 line-clamp-2">{product.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.formats.map((f) => (
            <span
              key={f}
              className="text-[0.65rem] uppercase tracking-wider text-cream/75 px-1.5 py-0.5 border border-border/60 rounded"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Link
            to={href}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center text-sm py-2.5 rounded-full border border-border/70 text-cream/90 hover:border-copper-light hover:text-copper-light transition-colors"
          >
            Details
          </Link>
          <a
            href={buy}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center text-sm py-2.5 rounded-full bg-copper text-walnut-deep font-medium hover:bg-copper-light transition-colors"
          >
            {product.isCustom ? "Send Design" : "Buy Now"}
          </a>
        </div>
      </div>
    </article>
  );
}
