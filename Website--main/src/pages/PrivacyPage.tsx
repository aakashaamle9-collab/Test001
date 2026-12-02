import { Link } from "@tanstack/react-router";
import { whatsappUrl } from "@/lib/whatsapp";
import { SeoHead, buildBreadcrumbSchema } from "@/components/site/SeoHead";

export default function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Rachnakar Design Studio Pune"
        description="Privacy policy for Rachnakar Design Studio in Baner, Pune covering data collection, WhatsApp enquiries, cookies, and user rights. Data Protection Officer / Grievance Officer: Aakash Aamle."
        path="/privacy"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
          {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://rachnakardesignstudio.com/privacy",
                name: "Privacy Policy",
                url: "https://rachnakardesignstudio.com/privacy",
              },
              {
                "@type": "Person",
                "@id": "https://rachnakardesignstudio.com/privacy#aakash-aamle",
                name: "Aakash Aamle",
                alternateName: "Aakash Ashok Aamle",
                jobTitle: "Data Protection Officer & Grievance Officer",
                telephone: "+91-77189-95120",
                email: "rachnakardesignstudio1020@gmail.com",
                worksFor: {
                  "@type": "Organization",
                  name: "Rachnakar Design Studio",
                  url: "https://rachnakardesignstudio.com/",
                },
                url: "https://rachnakardesignstudio.com/privacy",
              },
            ],
          },
        ]}
      />

      <section className="container-page pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.22em] text-cream/70">
          <Link to="/" className="hover:text-copper-light">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-cream/90">Privacy Policy</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="rounded-[2rem] border border-border/60 bg-[linear-gradient(135deg,oklch(0.17_0.018_50/0.9),oklch(0.13_0.014_50/0.95))] p-8 sm:p-10">
            <span className="text-[0.7rem] uppercase tracking-[0.42em] text-copper-light/85">
              Legal
            </span>
            <h1 className="mt-4 font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
              Privacy Policy
            </h1>
            <p className="mt-6 text-cream/80 leading-relaxed">
              Rachnakar Design Studio respects your privacy. This policy explains what information we
              collect, how we use it, and the choices available to you when you contact us or browse
              our website.
            </p>
            <div className="mt-8 rounded-2xl border border-border/50 bg-background/70 p-5 text-sm text-cream/85">
              <p className="font-medium text-cream">Effective date: 1 December 2026</p>
              <p className="mt-2">
                Contact:{" "}
                <a href="mailto:rachnakardesignstudio1020@gmail.com" className="text-copper-light underline underline-offset-4">
                  rachnakardesignstudio1020@gmail.com
                </a>{" "}
                · <a href="https://wa.me/919284400646" target="_blank" rel="noopener noreferrer" className="text-copper-light underline underline-offset-4">+91 92844 00646</a>
              </p>
              <p className="mt-2">
                Data Protection Officer / Grievance Officer: Aakash Aamle ·{" "}
                <a href="tel:+917718995120" className="text-copper-light underline underline-offset-4">+91 77189 95120</a>
              </p>
            </div>
          </div>

          <article className="rounded-[2rem] border border-border/60 bg-card/40 p-8 sm:p-10 text-sm leading-relaxed text-cream/80">
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-cream">Information collected</h2>
              <p>
                We collect information you provide directly, such as your name, email address, phone
                number, project details, and any reference images or files you share when you enquire
                about a design, request a quote, or contact us through WhatsApp or email.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Cookies</h2>
              <p>
                Our website may use essential cookies to keep the site secure and functional. We may
                also use analytics cookies to understand traffic patterns and improve performance. You
                can manage your browser settings to disable or limit cookies.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">WhatsApp enquiries</h2>
              <p>
                When you contact us via WhatsApp, the message content and phone number you provide are
                processed so we can respond to your inquiry. We do not share your personal data with
                third parties except as required to fulfill your request or comply with law.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Contact forms</h2>
              <p>
                If you submit a request through our website or email, we use the information you
                provide to answer your question, send a quote, or discuss your project requirements.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Analytics</h2>
              <p>
                We may use privacy-conscious analytics tools to understand basic website usage and
                improve the browsing experience. These tools collect aggregated information and do
                not identify you personally unless you choose to share your information with us directly.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Third-party services</h2>
              <p>
                Our website may use third-party services such as hosting, analytics, and embedded
                content providers. These services operate under their own privacy practices, and we
                encourage you to review their policies where relevant.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Your rights</h2>
              <p>
                You may request access to, correction of, or deletion of your personal information, or
                withdraw consent for certain processing activities where applicable. Contact our Data
                Protection Officer / Grievance Officer, Aakash Aamle (Aakash Ashok Aamle), at{" "}
                <a
                  href="tel:+917718995120"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  +91 77189 95120
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:rachnakardesignstudio1020@gmail.com"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  rachnakardesignstudio1020@gmail.com
                </a>
                .
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Data Protection Officer / Grievance Officer</h2>
              <p>
                Name: Aakash Aamle (Aakash Ashok Aamle) · Role: Data Protection Officer / Grievance
                Officer · Phone:{" "}
                <a
                  href="tel:+917718995120"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  +91 77189 95120
                </a>{" "}
                · Email:{" "}
                <a
                  href="mailto:rachnakardesignstudio1020@gmail.com"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  rachnakardesignstudio1020@gmail.com
                </a>{" "}
                · We respond to privacy and data grievance requests within 30 days.
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="font-display text-2xl text-cream">Contact</h2>
              <p>
                For privacy questions or requests, contact us via WhatsApp at{" "}
                <a
                  href={whatsappUrl("Hello Rachnakar Design Studio, I have a privacy question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  +91 92844 00646
                </a>{" "}
                or email us at{" "}
                <a
                  href="mailto:rachnakardesignstudio1020@gmail.com"
                  className="text-copper-light hover:text-cream underline underline-offset-4"
                >
                  rachnakardesignstudio1020@gmail.com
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
