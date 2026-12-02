import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { HeroVideo } from "@/components/site/HeroVideo";
import { SeoHead, buildLocalBusinessSchema } from "@/components/site/SeoHead";
import { FaqSection, buildFaqSchema } from "@/components/site/FaqSection";
import { LazyMapEmbed } from "@/components/site/LazyMapEmbed";
import { CATEGORIES, categoryPath } from "@/lib/catalogue";
import { workImage } from "@/lib/category-images";
import { whatsappUrl } from "@/lib/whatsapp";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { scheduleIdle } from "@/lib/schedule-idle";

const services = [
  {
    title: "CNC Routing & Cutting",
    desc: "Precision cuts on wood, HDHMR, MDF, plywood and acrylic — repeatable to the millimetre.",
  },
  {
    title: "3D Carving & Engraving",
    desc: "Sculptural relief work, bas-reliefs, name plates and bespoke wall art.",
  },
  {
    title: "Temple & Jali Design",
    desc: "Devotional mandirs and intricate jali screens with traditional motifs.",
  },
  {
    title: "Custom Furniture Panels",
    desc: "Designer doors, wardrobe shutters, partitions and feature wall panels.",
  },
];

const works = [
  {
    img: workImage("work-temple"),
    title: "Carved Mandir",
    tag: "Temple",
    alt: "CNC carved wooden mandir backdrop crafted in Baner, Pune",
  },
  {
    img: workImage("work-door"),
    title: "Heritage Door",
    tag: "Door",
    alt: "CNC carved teak heritage main entrance door, Baner Pune",
  },
  {
    img: workImage("work-panel"),
    title: "Backlit Mandala Panel",
    tag: "Wall art",
    alt: "Backlit HDHMR CNC mandala 3D wall panel, Pune interiors",
  },
  {
    img: workImage("work-sign"),
    title: "Engraved Name Plate",
    tag: "Signage",
    alt: "Custom CNC engraved wooden name plate by Rachnakar Design Studio, Pune",
  },
];

const designFileFeatures = [
  "2D Jali Designs",
  "3D Relief Carving Files",
  "Temple & Mandir Designs",
  "Door & Panel Designs",
  "Furniture Carving Files",
  "Custom CNC Designs",
];

const designFilesMessage = `Hello Rachnakar Design Studio,

I am interested in your CNC Design Files.

Requirements:
• Design Type:
• Machine Size:
• Material:
• Quantity:
• Reference Image (if any):

Please share pricing and delivery time.`;

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const root = heroRef.current;
    if (!root) return;
    let cancelled = false;
    let begun = false;
    let ctx: { revert: () => void } | undefined;
    let removePointerListener: (() => void) | undefined;
    const fallback = window.setTimeout(() => {
      void begin();
    }, 3500);

    const begin = async () => {
      if (begun) return;
      begun = true;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const eyebrow = root.querySelector("[data-hero-eyebrow]");
      const devnag = root.querySelector("[data-hero-devnag]");
      const title = root.querySelectorAll("[data-hero-line]");
      const para = root.querySelector("[data-hero-para]");
      const ctas = root.querySelectorAll("[data-hero-cta]");

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.0 } });
        tl.fromTo(eyebrow, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 })
          .fromTo(devnag, { y: 18 }, { y: 0, duration: 1.1 }, "-=0.3")
          .fromTo(title, { y: 18 }, { y: 0, stagger: 0.08 }, "-=0.7")
          .fromTo(para, { y: 16 }, { y: 0, duration: 0.8 }, "-=0.5")
          .fromTo(
            ctas,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, stagger: 0.08, duration: 0.7 },
            "-=0.5",
          );

        const video = root.querySelector("video, img");
        if (video) {
          gsap.to(video, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
          });
        }

        const layers = root.querySelectorAll<HTMLElement>("[data-parallax]");
        const onMove = (e: PointerEvent) => {
          const cx = window.innerWidth / 2,
            cy = window.innerHeight / 2;
          const nx = (e.clientX - cx) / cx;
          const ny = (e.clientY - cy) / cy;
          layers.forEach((layer) => {
            const distance = Number(layer.dataset.parallax) || 12;
            gsap.to(layer, { x: nx * distance, y: ny * distance, duration: 0.8, ease: "expo.out" });
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        removePointerListener = () => window.removeEventListener("pointermove", onMove);
      }, root);
    };

    const startAfterIntro = () => {
      window.clearTimeout(fallback);
      void begin();
    };
    const introAlreadyDone = (window as Window & { __rkIntroDone?: boolean }).__rkIntroDone;
    if (introAlreadyDone) startAfterIntro();
    else window.addEventListener("rk:intro-done", startAfterIntro, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("rk:intro-done", startAfterIntro);
      window.clearTimeout(fallback);
      removePointerListener?.();
      ctx?.revert();
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Rachnakar Design Studio | CNC Woodwork & Interiors Pune"
        description="Precision CNC woodwork, HDHMR & wood doors, mandir backdrops, jali partitions & 3D wall panels in Baner, Pune. Call +91 9284400646."
        path="/"
        jsonLd={[buildLocalBusinessSchema(), buildFaqSchema()]}
      />

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-end pt-20 pb-16 sm:pb-24 overflow-hidden"
      >
        <HeroVideo />
        <div className="container-page relative z-10 grid gap-8" data-parallax="14">
          <span
            data-hero-eyebrow
            className="text-[0.7rem] sm:text-xs tracking-[0.42em] uppercase text-copper-light/90"
          >
            Carving · Cutting · Engraving
          </span>
          <h1 className="font-display text-balance text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] text-cream max-w-5xl">
            <span
              data-hero-devnag
              lang="hi"
              className="font-devnag block text-copper-light text-[clamp(3rem,9vw,8rem)] leading-[1.2] mb-3"
            >
              रचनाकार
            </span>
            <span data-hero-line className="block">
              Where heritage carving meets
            </span>
            <span data-hero-line className="block">
              <em className="italic text-copper-light">modern precision.</em>
            </span>
          </h1>
          <p data-hero-para className="max-w-xl text-cream/80 text-base sm:text-lg leading-relaxed">
            A premium CNC woodwork &amp; home interiors studio in Baner, Pune — crafting bespoke
            wood &amp; HDHMR doors, temples, jali panels and sculptural furniture for discerning
            homes and architects.
          </p>
          <div className="flex flex-wrap gap-3">
            <span data-hero-cta>
              <Magnetic>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 min-h-[48px] rounded-full bg-copper text-walnut-deep px-7 py-3.5 font-medium hover:bg-copper-light transition-colors shadow-[0_18px_50px_-18px_oklch(0.80_0.075_70/0.6)]"
                >
                  Explore Catalogue
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </Magnetic>
            </span>
            <span data-hero-cta>
              <Magnetic>
                <a
                  href={whatsappUrl(
                    "Hello Rachnakar Design Studio, I'd like to discuss a project.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[48px] rounded-full border border-border/70 px-7 py-3.5 text-cream/90 hover:border-copper-light hover:text-copper-light transition-colors"
                >
                  WhatsApp Studio
                </a>
              </Magnetic>
            </span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="container-page py-24 sm:py-32">
        <Reveal variant="mask">
          <SectionLead eyebrow="Services" title="Crafted with precision, finished by hand" />
        </Reveal>
        <Reveal
          stagger={0.1}
          className="mt-14 grid gap-px bg-border/40 rounded-3xl overflow-hidden border border-border/40"
        >
          {services.map((s) => (
            <RevealItem variant="fade-up" key={s.title}>
              <div className="grid sm:grid-cols-[1fr_2fr] gap-6 p-8 sm:p-10 bg-background/60 hover:bg-card/60 transition-colors">
                <h3 className="font-display text-2xl sm:text-3xl text-cream/95">{s.title}</h3>
                <p className="text-cream/75 leading-relaxed max-w-2xl">{s.desc}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* CNC DESIGN FILES */}
      <section
        id="design-files"
        className="container-page py-24 sm:py-32 border-t border-border/40"
      >
        <Reveal variant="fade-up">
          <div className="rounded-[2rem] border border-border/60 bg-[linear-gradient(135deg,oklch(0.17_0.018_50/0.9),oklch(0.13_0.014_50/0.95))] p-8 sm:p-10 lg:p-12 shadow-[0_24px_70px_-24px_oklch(0.62_0.085_55/0.35)]">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div>
                <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
                  Design Files
                </span>
                <h2 className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
                  CNC Design Files for Designers
                </h2>
                <p className="mt-6 max-w-2xl text-cream/80 text-base sm:text-lg leading-relaxed">
                  Professional CNC-ready design files for workshops, manufacturers, and CNC
                  professionals.
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {designFileFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-2xl border border-border/50 bg-card/40 px-4 py-3 text-sm text-cream/85"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.5rem] border border-border/50 bg-background/70 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-cream/80">
                  Already own a CNC router? We provide professionally designed CNC-ready files for
                  workshops, furniture manufacturers, interior designers, and CNC professionals. We
                  also create completely custom designs from your reference image or concept.
                </p>
                <div className="mt-8">
                  <Magnetic>
                    <a
                      href={whatsappUrl(designFilesMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[48px] rounded-full bg-copper text-walnut-deep px-7 py-3.5 font-medium hover:bg-copper-light transition-colors shadow-[0_18px_50px_-18px_oklch(0.80_0.075_70/0.6)]"
                    >
                      Request Design Files
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CATEGORIES TEASER */}
      <section id="catalogue" className="container-page py-24 sm:py-32 border-t border-border/40">
        <Reveal
          variant="fade-up"
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <SectionLead eyebrow="Catalogue" title="15 categories. 225 CNC-ready designs." />
          <Link
            to="/products"
            className="inline-flex items-center min-h-[44px] text-sm text-copper-light hover:text-cream tracking-wider uppercase story-link"
          >
            All 15 categories →
          </Link>
        </Reveal>
        <Reveal
          stagger={0.05}
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {CATEGORIES.slice(0, 10).map((c) => (
            <RevealItem variant="scale" key={c.slug}>
              <Link
                to={categoryPath(c)}
                className="group relative aspect-square rounded-2xl border border-border/60 bg-card/40 p-5 flex flex-col justify-between overflow-hidden hover:border-copper/60 hover:-translate-y-1 transition-all duration-500"
              >
                <span className="text-[0.65rem] uppercase tracking-[0.28em] text-copper-light/85">
                  {String(CATEGORIES.indexOf(c) + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg text-cream leading-tight group-hover:text-copper-light transition-colors">
                  {c.name}
                </span>
                <span className="text-xs text-cream/70">{c.products.length} designs</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(300px circle at 50% 50%, oklch(0.80 0.075 70 / 0.12), transparent 60%)",
                  }}
                />
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* WORK */}
      <section id="work" className="container-page py-24 sm:py-32 border-t border-border/40">
        <Reveal variant="clip">
          <SectionLead eyebrow="Selected Work" title="A small glimpse of recent commissions" />
        </Reveal>
        <WorkGrid />
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="container-page py-24 sm:py-32 border-t border-border/40 grid lg:grid-cols-2 gap-12 lg:gap-20"
      >
        <Reveal variant="fade-right">
          <SectionLead eyebrow="About" title="A studio devoted to the line, the grain, the bit." />
          <p className="mt-8 text-cream/80 text-lg leading-relaxed">
            Rachnakar Design Studio was founded in Baner, Pune to bridge two worlds — the soul of
            Indian craft tradition and the exacting tolerances of modern CNC. Every carved wood or
            HDHMR panel and every digital file leaves our studio production-ready, machine-tested
            and tuned for the material it will live in.
          </p>
          <p className="mt-4 text-cream/75 leading-relaxed">
            We serve homeowners, architects, interior designers, builders, and temple committees
            across Baner, Aundh, Balewadi, Wakad, Pune, and across India.
          </p>
        </Reveal>
        <Reveal stagger={0.1} className="grid grid-cols-2 gap-4 self-start">
          <RevealItem variant="scale">
            <Stat n="15" label="Catalogue categories" />
          </RevealItem>
          <RevealItem variant="scale">
            <Stat n="225" label="CNC-ready designs" />
          </RevealItem>
          <RevealItem variant="scale">
            <Stat n="2000+" label="Projects delivered" />
          </RevealItem>
          <RevealItem variant="scale">
            <Stat n="100%" label="Hand-finished" />
          </RevealItem>
        </Reveal>
      </section>

      {/* FAQ (GEO / AI Search) */}
      <FaqSection />

      {/* CONTACT */}
      <section id="contact" className="container-page py-24 sm:py-32 border-t border-border/40">
        <Reveal variant="perspective">
          <SectionLead eyebrow="Contact" title="Tell us about your project." />
        </Reveal>
        <Reveal stagger={0.1} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <RevealItem variant="fade-up">
            <InfoCard
              label="Call Studio"
              value="+91 92844 00646"
              href="tel:+919284400646"
              external={false}
            />
          </RevealItem>
          <RevealItem variant="fade-up">
            <InfoCard
              label="WhatsApp"
              value="Chat on WhatsApp"
              href={whatsappUrl("Hello Rachnakar Design Studio")}
            />
          </RevealItem>
          <RevealItem variant="fade-up">
            <InfoCard
              label="Email"
              value="rachnakardesignstudio1020@gmail.com"
              href="mailto:rachnakardesignstudio1020@gmail.com"
              external={false}
            />
          </RevealItem>
          <RevealItem variant="fade-up">
            <InfoCard
              label="Studio"
              value="Baner, Pune · MH, India"
              href="https://maps.google.com/?q=Rachnakar+Design+Studio+Baner+Pune"
            />
          </RevealItem>
        </Reveal>

        <LazyMapEmbed />
      </section>
    </>
  );
}

function SectionLead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
        {title}
      </h2>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border/60 p-6 bg-card/40">
      <div className="font-display text-4xl text-copper-light">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.22em] text-cream/75">{label}</div>
    </div>
  );
}

function InfoCard({
  label,
  value,
  href,
  external = true,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group block min-h-[112px] rounded-2xl border border-border/60 bg-card/40 p-7 hover:border-copper/60 hover:bg-card/70 transition-colors"
    >
      <span className="text-[0.65rem] uppercase tracking-[0.32em] text-copper-light/85">
        {label}
      </span>
      <div className="mt-3 font-display text-xl sm:text-2xl text-cream group-hover:text-copper-light transition-colors break-words">
        {value}
      </div>
    </a>
  );
}

function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    const cancelIdle = scheduleIdle(() => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          ctx = gsap.context(() => {
            const figures = root.querySelectorAll<HTMLElement>("[data-work-figure]");

            figures.forEach((fig, i) => {
              const img = fig.querySelector<HTMLElement>("[data-work-img]");
              const caption = fig.querySelector<HTMLElement>("[data-work-cap]");
              const cover = fig.querySelector<HTMLElement>("[data-work-cover]");

              const tl = gsap.timeline({
                scrollTrigger: { trigger: fig, start: "top 85%", once: true },
                defaults: { ease: "expo.out" },
              });
              tl.fromTo(cover, { yPercent: 0 }, { yPercent: -101, duration: 1.4, delay: i * 0.12 })
                .fromTo(
                  img,
                  { scale: 1.4, filter: "blur(8px)" },
                  { scale: 1, filter: "blur(0px)", duration: 1.6 },
                  "<",
                )
                .fromTo(
                  caption,
                  { y: 40, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.8 },
                  "-=0.7",
                );

              if (img) {
                gsap.to(img, {
                  yPercent: -10,
                  ease: "none",
                  scrollTrigger: {
                    trigger: fig,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                });
              }
            });
          }, root);
        },
      );
    });
    return () => {
      cancelled = true;
      cancelIdle();
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={ref} className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {works.map((w) => (
        <figure
          key={w.title}
          data-work-figure
          className="group relative overflow-hidden rounded-2xl border border-border/60 bg-walnut"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              data-work-img
              src={w.img.src400}
              srcSet={`${w.img.src400} 400w, ${w.img.src800} 800w`}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
              alt={w.alt}
              loading="lazy"
              decoding="async"
              width={w.img.width}
              height={w.img.height}
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              style={{ willChange: "transform, filter" }}
            />
          </div>
          <span
            aria-hidden="true"
            data-work-cover
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.62 0.085 55) 0%, oklch(0.15 0.018 50) 100%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(500px circle at 50% 80%, oklch(0.80 0.075 70 / 0.18), transparent 60%)",
            }}
          />
          <figcaption
            data-work-cap
            className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-walnut-deep/95 to-transparent"
          >
            <span className="text-[0.65rem] uppercase tracking-[0.28em] text-copper-light/90">
              {w.tag}
            </span>
            <div className="font-display text-cream text-lg">{w.title}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
