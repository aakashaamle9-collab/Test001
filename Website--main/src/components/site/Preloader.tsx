import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LOGO_IMAGE } from "@/lib/category-images";

function splitGraphemes(s: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Seg) {
    const seg = new Seg("hi", { granularity: "grapheme" });
    return Array.from(seg.segment(s), (x) => x.segment);
  }
  return Array.from(s);
}

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function shouldSkipIntro() {
  return (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.sessionStorage.getItem("rk_intro_seen") === "1"
  );
}

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const tagline = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(() => !shouldSkipIntro());

  useIso(() => {
    if (!active) return;
    document.body.classList.add("rk-logo-cloak");
    document.body.style.overflow = "hidden";
  }, [active]);

  useEffect(() => {
    const introState = window as Window & { __rkIntroDone?: boolean };
    const markIntroDone = () => {
      introState.__rkIntroDone = true;
      window.dispatchEvent(new CustomEvent("rk:intro-done"));
    };

    if (!active) {
      if (!introState.__rkIntroDone) markIntroDone();
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      document.body.classList.remove("rk-logo-cloak");
      document.body.style.overflow = "";
      markIntroDone();
      setActive(false);
    };

    if (reduce) {
      finish();
      return;
    }

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    let decodeTimeout: number | undefined;
    const img = logo.current;
    const imageReady = img
      ? img.complete
        ? Promise.resolve()
        : img.decode().catch(() => {})
      : Promise.resolve();
    const timeoutFallback = new Promise<void>((resolve) => {
      decodeTimeout = window.setTimeout(resolve, 500);
    });

    void Promise.race([imageReady, timeoutFallback]).then(() => {
      if (decodeTimeout !== undefined) window.clearTimeout(decodeTimeout);
      if (cancelled) return;
      ctx = gsap.context(() => {
        const chars = word.current?.querySelectorAll<HTMLElement>("[data-char]") ?? [];
        const target = document.querySelector<HTMLElement>("[data-header-logo]");
        const from = img?.getBoundingClientRect();
        const to = target?.getBoundingClientRect();
        const sx = from && to ? to.width / from.width : 1;
        const sy = from && to ? to.height / from.height : 1;
        const dx = from && to ? to.left + to.width / 2 - (from.left + from.width / 2) : 0;
        const dy = from && to ? to.top + to.height / 2 - (from.top + from.height / 2) : 0;
        const tl = gsap.timeline({
          onComplete: () => {
            window.sessionStorage.setItem("rk_intro_seen", "1");
            finish();
          },
        });

        tl.set(logo.current, { scale: 0.15, opacity: 0, rotate: -14, filter: "blur(20px)" })
          .set(ring.current, { scale: 0.3, opacity: 0, rotate: -45 })
          .set(chars, { yPercent: 110, opacity: 0 })
          .set(tagline.current, { opacity: 0, y: 14, letterSpacing: "0.6em" })
          .to(ring.current, {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.55,
            ease: "expo.out",
          })
          .to(
            logo.current,
            {
              opacity: 1,
              scale: 1,
              rotate: 0,
              filter: "blur(0px)",
              duration: 0.55,
              ease: "expo.out",
            },
            "-=0.38",
          )
          .to(
            chars,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.45,
              ease: "expo.out",
              stagger: 0.035,
            },
            "<",
          )
          .to(
            tagline.current,
            {
              opacity: 1,
              y: 0,
              letterSpacing: "0.42em",
              duration: 0.38,
            },
            ">",
          )
          .to({}, { duration: 0.25 })
          .to(
            logo.current,
            {
              x: dx,
              y: dy,
              scaleX: sx,
              scaleY: sy,
              rotate: 0,
              filter: "blur(0px)",
              duration: 0.55,
              ease: "expo.inOut",
            },
            ">",
          )
          .to(
            [word.current, ring.current, tagline.current],
            {
              opacity: 0,
              y: -14,
              filter: "blur(8px)",
              duration: 0.3,
              ease: "power2.in",
            },
            "<",
          )
          .to(
            veil.current,
            {
              autoAlpha: 0,
              duration: 0.4,
              ease: "power2.out",
            },
            "<",
          );
        if (target) {
          tl.to(
            target,
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              ease: "power2.out",
              onStart: () => document.body.classList.remove("rk-logo-cloak"),
            },
            "<",
          );
        }
      }, root);
    });

    return () => {
      cancelled = true;
      if (decodeTimeout !== undefined) window.clearTimeout(decodeTimeout);
      ctx?.revert();
      document.body.style.overflow = "";
      document.body.classList.remove("rk-logo-cloak");
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={veil}
        className="absolute inset-0 bg-[oklch(0.08_0.012_50)]"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      />
      <div
        ref={ring}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, oklch(0.80 0.075 70 / 0.4) 90deg, oklch(0.62 0.085 55 / 0.6) 180deg, oklch(0.80 0.075 70 / 0.4) 270deg, transparent 360deg)",
          WebkitMask:
            "radial-gradient(circle, transparent 58%, #000 60%, #000 62%, transparent 64%)",
          mask: "radial-gradient(circle, transparent 58%, #000 60%, #000 62%, transparent 64%)",
          filter: "blur(0.5px)",
        }}
      />
      <img
        ref={logo}
        src={LOGO_IMAGE.src256}
        srcSet={LOGO_IMAGE.srcSet}
        sizes="208px"
        width={208}
        height={208}
        alt="Rachnakar Design Studio logo"
        loading="eager"
        decoding="async"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 sm:w-52 select-none rounded-2xl"
        draggable={false}
        style={{ transformOrigin: "center center" }}
      />
      <div className="absolute left-1/2 top-[calc(50%+150px)] sm:top-[calc(50%+190px)] -translate-x-1/2 text-center">
        <div
          ref={word}
          lang="hi"
          className="font-devnag text-copper-light text-5xl sm:text-6xl leading-[1.35] py-2 flex overflow-hidden"
        >
          {splitGraphemes("रचनाकार").map((c, i) => (
            <span key={i} data-char className="inline-block" style={{ willChange: "transform" }}>
              {c}
            </span>
          ))}
        </div>
        <div
          ref={tagline}
          className="mt-4 text-[0.6rem] sm:text-xs uppercase text-cream/75 tracking-[0.42em]"
        >
          Design Studio · Pune
        </div>
      </div>
    </div>
  );
}
