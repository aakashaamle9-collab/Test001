import { Link } from "@tanstack/react-router";
import { whatsappUrl } from "@/lib/whatsapp";
import { SeoHead, buildBreadcrumbSchema } from "@/components/site/SeoHead";

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms of Service | Rachnakar Design Studio Pune"
        description="Terms of service for Rachnakar Design Studio in Baner, Pune covering CNC woodwork services, custom designs, quotations & delivery."
        path="/terms"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Terms of Service",
            url: "https://rachnakardesignstudio.com/terms",
            publisher: {
              "@type": "Organization",
              name: "Rachnakar Design Studio",
              url: "https://rachnakardesignstudio.com",
            },
          },
        ]}
      />

      <section className="container-page pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.22em] text-cream/70">
          <Link to="/" className="hover:text-copper-light">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-cream/90">Terms of Service</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="rounded-[2rem] border border-border/60 bg-[linear-gradient(135deg,oklch(0.17_0.018_50/0.9),oklch(0.13_0.014_50/0.95))] p-8 sm:p-10">
            <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
              Legal
            </span>
            <h1 className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
              Terms of Service
            </h1>
            <p className="mt-6 text-cream/80 leading-relaxed">
              These terms govern the use of our CNC woodwork services, custom design commissions,
              and design file sales. By engaging with Rachnakar Design Studio, you agree to the
              terms below.
            </p>
            <div className="mt-8 rounded-2xl border border-border/50 bg-background/70 p-5 text-sm text-cream/85">
              <p className="font-medium text-cream">Effective date: 2 July 2026</p>
              <p className="mt-2">Contact: hello@rachnakardesignstudio.com · +91 92844 00646</p>
            </div>
          </div>

          <article className="rounded-[2rem] border border-border/60 bg-card/40 p-8 sm:p-10 text-sm leading-relaxed text-cream/80">
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-cream">Products and services</h2>
              <p>
                We provide CNC woodwork and design services for doors, temples, jali panels,
                wardrobe shutters, furniture, wall art, and custom commissions in wood, HDHMR, MDF,
                and plywood.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Custom CNC designs</h2>
              <p>
                Custom work is quoted based on design complexity, machine requirements, material
                considerations, turnaround time, and reference input.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Quotations and payments</h2>
              <p>
                All quotes are estimates until confirmed in writing. Payment terms are communicated
                in the quotation and must be honored for work to proceed.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Intellectual property</h2>
              <p>
                Designs created by Rachnakar Design Studio remain our intellectual property unless
                otherwise agreed in writing. You receive licensed usage rights for the agreed
                project scope.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Governing law</h2>
              <p>
                These terms are governed by the laws of India, and disputes shall be subject to the
                jurisdiction of the courts in Pune, Maharashtra, India.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Contact</h2>
              <p>
                For questions about these terms, contact us via WhatsApp at{" "}
                <a
                  href={whatsappUrl(
                    "Hello Rachnakar Design Studio, I have a question about your terms.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  +91 92844 00646
                </a>{" "}
                or email us at{" "}
                <a
                  href="mailto:hello@rachnakardesignstudio.com"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  hello@rachnakardesignstudio.com
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
