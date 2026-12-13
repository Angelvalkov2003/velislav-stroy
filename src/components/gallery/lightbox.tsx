"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, type MouseEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import type { GalleryImage } from "@/lib/gallery";

type LightboxProps = {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

const SWIPE_THRESHOLD = 50;

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null && images.length > 0;
  const count = images.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (index === null) return;
      const next = (index + direction + count) % count;
      onNavigate(next);
      trackEvent("gallery_navigate", { image: images[next]?.id, direction: direction === 1 ? "next" : "prev" });
    },
    [index, count, images, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const scrollY = window.scrollY;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
      scrollBehavior: documentElement.style.scrollBehavior,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    return () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      documentElement.style.scrollBehavior = previous.scrollBehavior;
    };
  }, [open]);

  if (!open || index === null) return null;

  const image = images[index];
  const ratio = image.src.width / image.src.height;
  const prev = images[(index - 1 + count) % count];
  const next = images[(index + 1) % count];

  const closeOnBackdrop = (e: MouseEvent<HTMLElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count < 2) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const position = `${index + 1} / ${count}`;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Галерия – снимка ${index + 1} от ${count}`}
      className="animate-fade-in fixed inset-0 z-50 flex touch-pan-y flex-col bg-[#060a13]/[0.96] text-white select-none"
      onClick={closeOnBackdrop}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="pointer-events-none flex h-16 shrink-0 items-center justify-between pr-2 pl-5 sm:h-20 sm:pr-4 sm:pl-8">
        <p className="tabular text-sm font-semibold tracking-[0.08em] text-white/80" aria-live="polite">
          {position}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Затвори галерията"
          className="pointer-events-auto flex size-12 items-center justify-center text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-7" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-24" onClick={closeOnBackdrop}>
        <figure
          key={image.id}
          className="animate-fade-in relative max-h-full max-w-full"
          style={{ aspectRatio: ratio, width: `min(100%, calc((100dvh - 11rem) * ${ratio.toFixed(4)}))` }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 85vw, 100vw"
            quality={85}
            placeholder="blur"
            loading="eager"
            draggable={false}
            className="object-contain"
          />
        </figure>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Предишна снимка"
              className="absolute top-1/2 left-3 hidden size-14 -translate-y-1/2 items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-ink sm:flex"
            >
              <ChevronLeft className="size-7" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Следваща снимка"
              className="absolute top-1/2 right-3 hidden size-14 -translate-y-1/2 items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white hover:bg-white hover:text-ink sm:flex"
            >
              <ChevronRight className="size-7" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="pointer-events-none flex min-h-24 shrink-0 items-center justify-between gap-4 px-3 pb-[env(safe-area-inset-bottom)] sm:justify-center sm:px-8">
        {count > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Предишна снимка"
            className="pointer-events-auto flex size-12 shrink-0 items-center justify-center border border-white/20 text-white/85 sm:hidden"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
        )}
        <p className="line-clamp-2 max-w-2xl text-center text-sm leading-snug text-white/70">{image.alt}</p>
        {count > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Следваща снимка"
            className="pointer-events-auto flex size-12 shrink-0 items-center justify-center border border-white/20 text-white/85 sm:hidden"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {count > 1 && (
        <div aria-hidden="true" className="pointer-events-none absolute size-px overflow-hidden opacity-0">
          {[prev, next].map((img) => (
            <div key={img.id} className="relative size-px">
              <Image src={img.src} alt="" fill sizes="(min-width: 640px) 85vw, 100vw" quality={85} loading="eager" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
