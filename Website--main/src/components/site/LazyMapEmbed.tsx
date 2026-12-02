import { useEffect, useRef, useState } from "react";

export function LazyMapEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || visible) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div
      ref={containerRef}
      className="mt-10 overflow-hidden rounded-2xl border border-border/60 bg-card/40"
    >
      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-walnut-deep">
        {visible ? (
          <iframe
            title="Rachnakar Design Studio location map — Baner, Pune"
            src="https://maps.google.com/maps?q=Rachnakar+Design+Studio,+S.R.+130%2F1%2F2+Ram+Indu+Park+Lane,+3,+Baner+Rd,+Pune,+Maharashtra+411045&t=&z=17&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
            allowFullScreen
          />
        ) : (
          <div className="h-full w-full grid place-items-center text-sm text-cream/70">
            Loading Rachnakar Design Studio map…
          </div>
        )}
      </div>
    </div>
  );
}
