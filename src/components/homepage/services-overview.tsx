import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { getImage } from "@/lib/gallery";
import { getService, type Service } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

function ServiceText({ service, tone = "light" }: { service: Service; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-col">
      <p className={`tabular text-sm font-bold ${dark ? "text-brand" : "text-brand-deep"}`}>{service.index} / 04</p>
      <h3 className={`display mt-3 text-[1.9rem] sm:text-4xl lg:text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}>
        <Link href={service.path} className="transition-colors hover:text-brand">
          {service.name}
        </Link>
      </h3>
      <p className={`mt-4 max-w-md leading-relaxed ${dark ? "text-white/80" : "text-ink-soft"}`}>{service.summary}</p>
      <ul className={`mt-6 grid grid-cols-2 gap-x-6 border-t ${dark ? "border-white/15" : "border-line"}`}>
        {service.highlights.map((h) => (
          <li
            key={h}
            className={`border-b py-3 text-sm font-semibold ${dark ? "border-white/15 text-white" : "border-line text-ink"}`}
          >
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link
          href={service.path}
          className={`group inline-flex items-center gap-2 font-bold ${dark ? "text-white" : "text-ink"}`}
        >
          <span className={`border-b-2 pb-0.5 ${dark ? "border-brand" : "border-brand"}`}>Повече за услугата</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          <span className="sr-only">{service.name}</span>
        </Link>
        <a
          href={siteConfig.phone.href}
          data-track="phone_click"
          data-track-location={`services-${service.slug}`}
          className={`inline-flex items-center gap-2 text-sm font-semibold ${
            dark ? "text-white/75 hover:text-white" : "text-muted hover:text-ink"
          }`}
        >
          <Phone className="size-4" aria-hidden="true" />
          Обади се за оферта
        </a>
      </div>
    </div>
  );
}

function Photo({ id, sizes, className = "" }: { id: string; sizes: string; className?: string }) {
  const img = getImage(id);
  return (
    <div className={`relative overflow-hidden bg-paper ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
    </div>
  );
}

export function ServicesOverview() {
  const razchistvane = getService("razchistvane");
  const kartene = getService("kartene-i-demontazh");
  const izvozvane = getService("izvozvane");
  const remonti = getService("osnovni-remonti");

  return (
    <section id="uslugi" aria-labelledby="uslugi-title" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="uslugi-title"
            eyebrow="Услуги"
            title="Четири вида дейности. Един изпълнител."
            className="lg:col-span-7"
          />
          <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            Можете да ни повикате само за една от услугите или да ни поверите целия обект – от освобождаването на
            помещението до последния довършителен детайл.
          </p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-12 lg:pt-16">
          <Photo
            id={razchistvane.heroImage!}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]"
          />
          <div className="lg:col-span-5 lg:self-center">
            <ServiceText service={razchistvane} />
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-line pt-12 lg:mt-24 lg:grid-cols-12 lg:gap-12 lg:pt-16">
          <div className="lg:col-span-5 lg:self-center">
            <ServiceText service={kartene} />
          </div>
          <div className="grid grid-cols-5 gap-3 lg:col-span-7">
            <Photo id={kartene.heroImage!} sizes="(min-width: 1024px) 34vw, 60vw" className="col-span-3 aspect-[3/4]" />
            <Photo
              id={kartene.images[0]}
              sizes="(min-width: 1024px) 22vw, 40vw"
              className="col-span-2 aspect-[3/4] self-end lg:mb-[-2rem]"
            />
          </div>
        </div>
      </div>

      <div className="wrap mt-20 lg:mt-28">
        <div className="relative grid gap-10 overflow-hidden bg-ink px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-16">
          <div className="lg:col-span-6">
            <p
              aria-hidden="true"
              className="display text-[2.4rem] text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.28)] xs:text-5xl lg:text-[4.25rem] xl:text-[5rem]"
            >
              Товарим.
              <br />
              Изнасяме.
              <br />
              <span className="text-brand [-webkit-text-stroke:0]">Извозваме.</span>
            </p>
          </div>
          <div className="lg:col-span-6 lg:pt-2">
            <ServiceText service={izvozvane} tone="dark" />
          </div>
        </div>
      </div>

      <div className="wrap mt-20 lg:mt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Photo id="okachen-tavan-led-luni" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/3]" />
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Photo id="remont-banya-sivi-plochki" sizes="(min-width: 1024px) 27vw, 50vw" className="aspect-[4/3]" />
              <Photo id="el-tablo-okabelyavane" sizes="(min-width: 1024px) 27vw, 50vw" className="aspect-[4/3]" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
            <ServiceText service={remonti} />
            <p className="mt-10 border-l-2 border-brand pl-5 text-sm leading-relaxed text-muted">
              Не предлагаме сглобяване на мебели. Фокусът ни е разчистването, къртенето, извозването и ремонтните
              дейности.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
