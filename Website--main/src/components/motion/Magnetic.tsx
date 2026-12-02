import { useEffect, useRef, type ReactNode } from "react";
import { scheduleIdle } from "@/lib/schedule-idle";

export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const cancelIdle = scheduleIdle(() => {
      void import("gsap").then(({ default: gsap }) => {
        if (cancelled) return;
        const target = el.firstElementChild as HTMLElement | null;
        if (!target) return;

        const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "expo.out" });
        const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "expo.out" });
        let frameId = 0;
        let pointerX = 0;
        let pointerY = 0;
        const onMove = (e: PointerEvent) => {
          pointerX = e.clientX;
          pointerY = e.clientY;
          if (frameId) return;
          frameId = window.requestAnimationFrame(() => {
            frameId = 0;
            const r = el.getBoundingClientRect();
            const x = pointerX - (r.left + r.width / 2);
            const y = pointerY - (r.top + r.height / 2);
            xTo(x * strength);
            yTo(y * strength);
          });
        };
        const onLeave = () => {
          if (frameId) window.cancelAnimationFrame(frameId);
          frameId = 0;
          xTo(0);
          yTo(0);
        };

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanup = () => {
          if (frameId) window.cancelAnimationFrame(frameId);
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
    });
    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, [strength]);

  return (
    <span ref={ref} data-magnetic className={className}>
      {children}
    </span>
  );
}
