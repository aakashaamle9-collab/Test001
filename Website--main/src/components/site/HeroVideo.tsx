import { useEffect, useRef, useState } from "react";
import heroVideoSrc from "@/assets/cnc-hero.mp4";
import { HERO_POSTER } from "@/lib/category-images";

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduceMotion || saveData) return;

    const idleWindow = window as IdleWindow;
    let cancelIdle: (() => void) | undefined;
    const startVideo = () => {
      let idleId: number | undefined;
      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        v.src = heroVideoSrc;
        void v.play().catch(() => {});
      };

      const timeoutId = window.setTimeout(start, 1200);
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(start, { timeout: 1200 });
      }
      cancelIdle = () => {
        window.clearTimeout(timeoutId);
        if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      };
    };

    if (document.readyState === "complete") {
      startVideo();
    } else {
      window.addEventListener("load", startVideo, { once: true });
    }

    return () => {
      window.removeEventListener("load", startVideo);
      cancelIdle?.();
    };
  }, []);

  const heroPosterSrc = HERO_POSTER.src;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={heroPosterSrc}
        srcSet={HERO_POSTER.srcSet}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        width={1280}
        height={720}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          videoReady ? "opacity-0" : "opacity-100"
        }`}
      />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <track kind="captions" src="data:text/vtt,WEBVTT" label="No audio" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.10_0.014_50)/0.55] via-[oklch(0.10_0.014_50)/0.35] to-[oklch(0.10_0.014_50)/0.85]" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)", opacity: 0.4 }}
      />
    </div>
  );
}
