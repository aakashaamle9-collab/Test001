import { useEffect } from "react";

type ImageLightboxProps = {
  open: boolean;
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  onClose: () => void;
};

export function ImageLightbox({
  open,
  src,
  alt,
  caption,
  width = 1600,
  height = 2142,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
    >
      <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-size image"
          className="self-end mb-3 h-11 w-11 min-h-[44px] min-w-[44px] rounded-full border border-border/80 bg-background/90 text-cream grid place-items-center hover:border-copper-light hover:text-copper-light transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        <div className="overflow-hidden rounded-2xl border border-border/60 bg-walnut-deep max-h-[78vh]">
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            decoding="async"
            className="max-h-[78vh] w-auto h-auto object-contain"
          />
        </div>

        {caption && (
          <p className="mt-3 text-center text-sm text-cream/85 font-display tracking-wide">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
