"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

import { Lightbox } from "@/components/gallery/lightbox";
import { trackEvent } from "@/lib/analytics";
import type { GalleryImage } from "@/lib/gallery";

export function ServicePhotos({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const cols = images.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <>
      <ul className={`grid grid-cols-2 gap-2 sm:gap-3 ${cols}`}>
        {images.map((img, i) => (
          <li key={img.id} className={images.length % 2 === 1 && i === 0 ? "col-span-2 lg:col-span-1" : ""}>
            <button
              type="button"
              onClick={() => {
                setActive(i);
                trackEvent("gallery_open", { image: img.id, source: "service" });
              }}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-paper"
              aria-label={`Отвори снимка: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                placeholder="blur"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={active} onClose={close} onNavigate={setActive} />
    </>
  );
}
