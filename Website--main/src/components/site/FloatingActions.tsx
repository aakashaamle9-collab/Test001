import { whatsappUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5"
    >
      <a
        href="tel:+919284400646"
        aria-label="Call Rachnakar Design Studio at +91 9284400646"
        className="h-12 w-12 min-h-[44px] min-w-[44px] rounded-full border border-border/80 bg-background/90 backdrop-blur-md text-cream shadow-lg grid place-items-center hover:border-copper-light hover:text-copper-light transition-colors"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>
      <a
        href={whatsappUrl("Hello Rachnakar Design Studio, I'd like to discuss a CNC woodwork project.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rachnakar Design Studio on WhatsApp"
        className="h-12 w-12 min-h-[44px] min-w-[44px] rounded-full bg-copper text-walnut-deep shadow-[0_12px_32px_-8px_oklch(0.80_0.075_70/0.65)] grid place-items-center hover:bg-copper-light transition-colors"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </div>
  );
}
