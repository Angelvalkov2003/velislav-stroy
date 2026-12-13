import Image from "next/image";
import { MapPin } from "lucide-react";

import { CallButton, PhoneNumber, ViberButton } from "@/components/contact/contact-links";
import { getImage } from "@/lib/gallery";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  const main = getImage("remont-hol-led-tavan");
  const side = getImage("remont-banya-dekorativni-plochki");

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="wrap grid gap-10 pt-7 pb-14 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-20 xl:gap-16">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.14em] text-brand-deep uppercase sm:text-[0.8125rem]">
            Разчистване <span className="text-brand">•</span> Къртене <span className="text-brand">•</span> Ремонти{" "}
            <span className="text-brand">•</span> Извозване
          </p>
          <h1
            id="hero-title"
            className="display mt-4 text-[2.3rem] text-ink xs:text-[2.85rem] sm:mt-5 sm:text-[3.75rem] xl:text-[4.6rem]"
          >
            Разчистване, къртене и ремонти в&nbsp;София
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-snug font-semibold tracking-tight text-ink sm:mt-6 sm:text-2xl">
            От първото къртене до последния детайл – поемаме целия ремонт.
          </p>
          <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-ink-soft sm:mt-4 sm:text-lg">
            Една бригада за разчистване, демонтаж, извозване и цялостно обновяване на жилища и помещения. С
            професионално отношение, коректни оферти и внимание към всеки обект.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <CallButton location="hero" label="Обади се за оферта" size="lg" />
            <ViberButton location="hero" size="lg" />
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 border-t border-line pt-6 sm:mt-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">Телефон за оферта</p>
              <PhoneNumber location="hero-number" className="mt-1 block text-3xl font-extrabold tracking-tight text-ink sm:text-[2.1rem]" />
            </div>
            <p className="flex items-center gap-2 pb-1 text-sm font-semibold text-ink-soft">
              <MapPin className="size-4 text-brand-deep" aria-hidden="true" />
              {siteConfig.area}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-2 sm:gap-3 lg:col-span-6">
          <div className="relative col-span-4 aspect-[4/5] overflow-hidden bg-paper lg:aspect-auto lg:min-h-[38rem]">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              sizes="(min-width: 1024px) 34vw, 66vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
          <div className="col-span-2 flex flex-col gap-2 sm:gap-3">
            <div className="relative aspect-[3/4] overflow-hidden bg-paper">
              <Image
                src={side.src}
                alt={side.alt}
                fill
                sizes="(min-width: 1024px) 17vw, 33vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-end bg-brand-deep p-3 text-white sm:p-5">
              <p className="text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">1</p>
              <p className="mt-2 text-xs leading-snug font-semibold text-white/85 sm:text-sm">
                бригада – от празното помещение до готовия ремонт
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
