"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { trackEvent } from "@/lib/analytics";
import type { GalleryImage } from "@/lib/gallery";

import { Lightbox } from "./lightbox";

type Tile = { id: string; className: string; sizes: string };

const tiles: Tile[] = [
  { id: "dekorativna-mazilka-stalbishte", className: "col-span-1 row-span-2 lg:col-span-4", sizes: "(min-width: 1024px) 33vw, 50vw" },
  { id: "maistor-proverka-stena", className: "col-span-1 lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 50vw" },
  { id: "dekorativna-mazilka-tamna", className: "col-span-1 row-span-2 lg:col-span-3", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { id: "tavan-plafon-sinya-mazilka", className: "col-span-1 lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 50vw" },
  { id: "dekorativna-mazilka-v-proces", className: "col-span-2 lg:col-span-3", sizes: "(min-width: 1024px) 25vw, 100vw" },
  { id: "tavan-led-osvetlenie-sin", className: "col-span-1 lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 50vw" },
  { id: "remont-banya-dekorativni-plochki-dush", className: "col-span-1 lg:col-span-4", sizes: "(min-width: 1024px) 33vw, 50vw" },
];

export function FeaturedGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <ul className="grid auto-rows-[9rem] grid-cols-2 gap-2 xs:auto-rows-[11rem] sm:auto-rows-[14rem] sm:gap-3 lg:auto-rows-[15rem] lg:grid-cols-12">
        {tiles.map((tile, i) => {
          const index = images.findIndex((img) => img.id === tile.id);
          const img = images[index];
          if (!img) return null;
          return (
            <Reveal key={tile.id} as="li" from="scale" delay={i * 70} className={tile.className}>
              <button
                type="button"
                onClick={() => {
                  setActive(index);
                  trackEvent("gallery_open", { image: img.id, source: "homepage" });
                }}
                className="group relative block size-full overflow-hidden bg-paper"
                aria-label={`Отвори снимка: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={tile.sizes}
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </button>
            </Reveal>
          );
        })}
      </ul>
      <Lightbox images={images} index={active} onClose={close} onNavigate={setActive} />
    </>
  );
}
