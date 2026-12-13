"use client";

import Image from "next/image";
import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { Maximize2 } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { galleryCategories, type GalleryCategory, type GalleryImage } from "@/lib/gallery";

import { Lightbox } from "./lightbox";

type Filter = GalleryCategory | "all";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? images : images.filter((img) => img.category === filter)),
    [filter, images],
  );

  const counts = useMemo(() => {
    const map = new Map<GalleryCategory, number>();
    images.forEach((img) => map.set(img.category, (map.get(img.category) ?? 0) + 1));
    return map;
  }, [images]);

  const open = (i: number) => {
    setActive(i);
    trackEvent("gallery_open", { image: visible[i]?.id, source: "gallery" });
  };
  const close = useCallback(() => setActive(null), []);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "Всички", count: images.length },
    ...galleryCategories.map((c) => ({ id: c.id, label: c.label, count: counts.get(c.id) ?? 0 })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label="Филтър по вид дейност"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters
          .filter((f) => f.count > 0)
          .map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`flex h-11 shrink-0 items-center gap-2 border px-4 text-sm font-semibold transition-colors ${
                filter === f.id
                  ? "border-ink bg-ink text-white"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {f.label}
              <span className={`tabular text-xs ${filter === f.id ? "text-white/60" : "text-muted"}`}>{f.count}</span>
            </button>
          ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Показани са {visible.length} снимки
      </p>

      <ul className="mt-8 flex flex-wrap gap-2 [--row:9.5rem] after:grow-[999] after:content-[''] xs:[--row:11rem] sm:gap-3 sm:[--row:15rem] lg:[--row:18rem]">
        {visible.map((img, i) => {
          const ratio = img.src.width / img.src.height;
          const style: CSSProperties = { flexGrow: ratio * 100, flexBasis: `calc(var(--row) * ${ratio.toFixed(4)})` };
          return (
            <li key={img.id} style={style} className="relative min-w-0">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden bg-paper"
                style={{ aspectRatio: ratio }}
                aria-label={`Отвори снимка ${i + 1} от ${visible.length}: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 40vw, 50vw"
                  loading={i < 4 ? "eager" : "lazy"}
                  fetchPriority={i < 2 ? "high" : "auto"}
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
                <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center bg-white text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox images={visible} index={active} onClose={close} onNavigate={setActive} />
    </>
  );
}
