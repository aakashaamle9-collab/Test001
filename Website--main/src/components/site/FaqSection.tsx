import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { JsonLdObject } from "./SeoHead";

export const FAQ_ITEMS = [
  {
    q: "How much does CNC wood carving or jali cutting cost in Pune?",
    a: "In Pune, 2D CNC jali cutting on HDHMR, MDF, or WPC typically starts from ₹90–₹180 per sq. ft., while 3D CNC wood carving for doors, mandir backdrops, and wall panels ranges from ₹350 to ₹1,200+ per sq. ft. depending on carving depth, intricacy, and material. Share your dimensions on WhatsApp (+91 9284400646) for an exact quote.",
  },
  {
    q: "Which materials do you carve for doors, wardrobes, and home interiors?",
    a: "We precision-route solid Burma teak (Sagwan), mahogany, walnut, HDHMR (High-Density High-Moisture-Resistant board), MDF, WPC boards, marine plywood, Corian, and acrylic. For modular wardrobes, jali partitions, and 3D feature walls in Pune homes, 18mm–25mm HDHMR is our most popular moisture-resistant choice.",
  },
  {
    q: "What is the typical delivery timeline for CNC woodwork in Pune?",
    a: "Standard 2D jali panels and wardrobe shutters are completed in 2–4 working days. Deep 3D carved main doors, mandir backdrops, and custom furniture panels take 5–10 working days including hand-sanding and finishing. Digital CNC files (RLF, STL, DXF) are delivered within 24–48 hours.",
  },
  {
    q: "Which areas in Pune does Rachnakar Design Studio serve?",
    a: "Our studio is located in Baner, Pune, and we serve homeowners, interior designers, architects, and carpenters across Baner, Aundh, Balewadi, Wakad, Pashan, Sus, Hinjewadi, Kothrud, and all of Pune and Maharashtra. Digital CNC design files are delivered pan-India.",
  },
  {
    q: "Can I order a custom CNC design from a reference photo or Pinterest image?",
    a: "Yes. Every category in our catalogue includes a Custom Design option — simply send your photo, sketch, or AutoCAD drawing via WhatsApp (+91 9284400646) with panel size and material preference. We create the 3D relief model, share a preview, and either carve the finished panel or deliver the machine-ready CNC file.",
  },
];

export function buildFaqSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="container-page py-24 sm:py-32 border-t border-border/40">
      <Reveal variant="fade-up" className="max-w-3xl">
        <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
          Frequently Asked Questions
        </span>
        <h2 className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
          CNC woodwork, materials &amp; timelines in Pune
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-btn-${idx}`;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-border/60 bg-card/40 overflow-hidden transition-colors hover:border-copper/60"
            >
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[56px] flex items-center justify-between gap-4 px-6 py-5 text-left text-cream hover:text-copper-light transition-colors"
                >
                  <span className="font-display text-lg sm:text-xl leading-snug">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 h-8 w-8 rounded-full border border-border/70 grid place-items-center text-copper-light transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-cream/80"
              >
                {item.a}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
