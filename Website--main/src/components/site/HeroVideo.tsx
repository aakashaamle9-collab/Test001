import { useEffect, useRef, useState } from "react";
import heroVideoSrc from "@/assets/cnc-hero.mp4";
import { HERO_POSTER } from "@/lib/category-images";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* High-priority LCP hero poster image (no lazy loading) */}
      <img
        src={HERO_POSTER.src}
        srcSet={HERO_POSTER.srcSet}
        sizes="100vw"
        width={HERO_POSTER.width}
        height={HERO_POSTER.height}
        alt="Precision CNC wood carving in progress at Rachnakar Design Studio, Baner Pune"
        fetchPriority="high"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          videoReady ? "opacity-0" : "opacity-100"
        }`}
      />
      <video
        ref={ref}
        src={heroVideoSrc}
        poster={HERO_POSTER.src}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        onCanPlay={() => setVideoReady(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.10_0.014_50)/0.55] via-[oklch(0.10_0.014_50)/0.35] to-[oklch(0.10_0.014_50)/0.85]" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)", opacity: 0.4 }}
      />
    </div>
  );
}
