import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";

import { CallButton, PhoneNumber, ViberButton } from "@/components/contact/contact-links";
import { CtaBand } from "@/components/contact/cta-band";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqList } from "@/components/ui/faq-list";
import { Reveal } from "@/components/ui/reveal";
import { getImage } from "@/lib/gallery";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { getService, type Service, type ServiceSlug } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

import { ServicePhotos } from "./service-photos";

function HeroActions({ service, tone = "light" }: { service: Service; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
        <CallButton location={`service-hero-${service.slug}`} label="Обади се за оферта" size="lg" tone={tone} />
        <ViberButton location={`service-hero-${service.slug}`} size="lg" tone={tone} />
      </div>
      <div
        className={`mt-8 flex flex-wrap items-end gap-x-8 gap-y-3 border-t pt-6 ${dark ? "border-white/15" : "border-line"}`}
      >
        <PhoneNumber
          location={`service-hero-number-${service.slug}`}
          className={`text-3xl font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}
        />
        <p className={`flex items-center gap-2 pb-1 text-sm font-semibold ${dark ? "text-white/70" : "text-ink-soft"}`}>
          <MapPin className={`size-4 ${dark ? "text-brand" : "text-brand-deep"}`} aria-hidden="true" />
          {siteConfig.area}
        </p>
      </div>
    </>
  );
}

function crumbs(service: Service) {
  return [
    { name: "Начало", path: "/" },
    { name: "Услуги", path: "/#uslugi" },
    { name: service.name, path: service.path },
  ];
}

function PhotoHero({ service }: { service: Service }) {
  const hero = getImage(service.heroImage!);
  return (
    <section aria-labelledby="service-title" className="border-b border-line">
      <div className="wrap pt-8 sm:pt-10">
        <Breadcrumbs items={crumbs(service)} />
      </div>
      <div className="wrap grid gap-10 pt-10 pb-14 lg:grid-cols-12 lg:gap-14 lg:pt-12 lg:pb-20">
        <div className="flex flex-col justify-center lg:col-span-6">
          <Reveal from="down" immediate delay={80}>
            <p className="tabular text-sm font-bold text-brand-deep">Услуга {service.index}</p>
          </Reveal>
          <Reveal from="left" immediate delay={40} duration={960}>
            <h1 id="service-title" className="display mt-3 text-[2.2rem] text-ink xs:text-[2.6rem] sm:text-5xl xl:text-[4rem]">
              {service.h1}
            </h1>
          </Reveal>
          <Reveal from="up" immediate delay={360}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{service.lead}</p>
          </Reveal>
          <Reveal from="up" immediate delay={520}>
            <HeroActions service={service} />
          </Reveal>
        </div>
        <Reveal
          from="scale"
          immediate
          delay={180}
          duration={1100}
          className="relative aspect-[4/3] overflow-hidden bg-paper sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[32rem]"
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

function TypeHero({ service }: { service: Service }) {
  return (
    <section aria-labelledby="service-title" className="bg-ink text-white">
      <div className="wrap grid gap-12 pt-8 pb-16 sm:pt-10 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-7">
          <Breadcrumbs items={crumbs(service)} tone="dark" />
          <Reveal from="down" immediate delay={100}>
            <p className="tabular mt-12 text-sm font-bold text-brand lg:mt-20">Услуга {service.index}</p>
          </Reveal>
          <Reveal from="left" immediate delay={40} duration={960}>
            <h1 id="service-title" className="display mt-3 text-[2.2rem] text-white xs:text-[2.6rem] sm:text-5xl xl:text-[4rem]">
              {service.h1}
            </h1>
          </Reveal>
          <Reveal from="up" immediate delay={360}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{service.lead}</p>
          </Reveal>
          <Reveal from="up" immediate delay={520}>
            <HeroActions service={service} tone="dark" />
          </Reveal>
        </div>
        <Reveal from="right" immediate delay={280} className="hidden lg:col-span-5 lg:flex lg:items-end lg:justify-end">
          <p
            aria-hidden="true"
            className="display text-right text-[5.5rem] text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.28)] xl:text-[6.5rem]"
          >
            Товарим.
            <br />
            Изнасяме.
            <br />
            <span className="text-brand [-webkit-text-stroke:0]">Извозваме.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug);
  const related = service.related.map(getService);
  const photos = service.images.map(getImage);
  const groupOffsets = service.groups.map((_, gi) =>
    service.groups.slice(0, gi).reduce((sum, g) => sum + g.items.length, 0),
  );

  return (
    <>
      {service.heroImage ? <PhotoHero service={service} /> : <TypeHero service={service} />}

      <section aria-label="За услугата" className="py-20 sm:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
          <p className="eyebrow self-start lg:col-span-4 lg:mt-3">За услугата</p>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-[1.75rem]">{service.intro[0]}</p>
            {service.intro.slice(1).map((p) => (
              <p key={p} className="max-w-2xl text-lg leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {service.groups.map((group, gi) => (
        <section
          key={group.title}
          aria-labelledby={`group-${gi}`}
          className={gi === 0 ? "pb-20 sm:pb-24" : "border-t border-line py-20 sm:py-24"}
        >
          <div className="wrap">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id={`group-${gi}`} className="display text-[1.9rem] text-ink sm:text-4xl lg:text-[2.75rem]">
                {group.title}
              </h2>
              {service.groups.length > 1 && (
                <p className="tabular text-sm font-bold text-muted">
                  {String(gi + 1).padStart(2, "0")} / {String(service.groups.length).padStart(2, "0")}
                </p>
              )}
            </div>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, ii) => (
                <li key={item.title} className="border-t border-line py-7">
                  <span className="tabular text-sm font-bold text-brand-deep">
                    {String(groupOffsets[gi] + ii + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {service.spotlight && (
        <section aria-labelledby="spotlight-title" className="bg-ink py-20 text-white sm:py-24">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow text-white/60">Ремонт на баня</p>
              <h2 id="spotlight-title" className="display mt-5 text-[2rem] text-white sm:text-4xl lg:text-[2.9rem]">
                {service.spotlight.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/75">{service.spotlight.text}</p>
              <div className="mt-8">
                <CallButton location={`spotlight-${service.slug}`} label="Обади се за ремонт на баня" tone="dark" size="lg" />
              </div>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7">
              {service.spotlight.steps.map((step, i) => (
                <li key={step} className="flex items-baseline gap-6 border-t border-white/15 py-5 last:border-b">
                  <span className="tabular text-sm font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-semibold sm:text-xl">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section aria-labelledby="notes-title" className="bg-paper py-20 sm:py-24">
        <div className="wrap">
          <h2 id="notes-title" className="display max-w-2xl text-[1.9rem] text-ink sm:text-4xl lg:text-[2.75rem]">
            {service.notesTitle}
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {service.notes.map((note) => (
              <li key={note.title} className="flex gap-4">
                <Check className="mt-1 size-5 shrink-0 text-brand-deep" strokeWidth={2.5} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-ink">{note.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{note.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="photos-title" className="py-20 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">От нашите обекти</p>
              <h2 id="photos-title" className="display mt-5 text-[1.9rem] text-ink sm:text-4xl">
                Снимки от работата ни
              </h2>
            </div>
            <Link href="/galeriya" className="group inline-flex items-center gap-2 font-bold text-ink">
              <span className="border-b-2 border-brand pb-0.5">Цялата галерия</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10">
            <ServicePhotos images={photos} />
          </div>
        </div>
      </section>

      <section aria-labelledby="service-faq-title" className="border-t border-line py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Въпроси</p>
            <h2 id="service-faq-title" className="display mt-5 text-[1.9rem] text-ink sm:text-4xl">
              Въпроси за услугата
            </h2>
            <p className="mt-6 leading-relaxed text-ink-soft">
              Не намирате отговор? Обадете се на{" "}
              <PhoneNumber
                location={`service-faq-${service.slug}`}
                className="font-bold text-ink underline decoration-brand underline-offset-4"
              />
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={service.faqs} />
          </div>
        </div>
      </section>

      <nav aria-labelledby="related-title" className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="wrap">
          <h2 id="related-title" className="display text-[1.9rem] text-ink sm:text-4xl">
            Свързани услуги
          </h2>
          <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="bg-white">
                <Link href={r.path} className="group flex h-full flex-col p-7 transition-colors hover:bg-ink sm:p-8">
                  <span className="tabular text-sm font-bold text-brand-deep group-hover:text-brand">{r.index}</span>
                  <span className="mt-4 text-2xl font-extrabold tracking-tight text-ink group-hover:text-white">{r.name}</span>
                  <span className="mt-3 flex-1 leading-relaxed text-ink-soft group-hover:text-white/70">{r.summary}</span>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-ink group-hover:text-white">
                    Към услугата
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-soft">
            Или се върнете към{" "}
            <Link href="/" className="font-semibold text-ink underline decoration-brand underline-offset-4">
              началната страница
            </Link>
            .
          </p>
        </div>
      </nav>

      <CtaBand
        location={service.slug}
        title="Нужна ви е тази услуга?"
        text="Обадете се или ни пишете във Viber. Опишете обекта и ще уточним дейностите и офертата."
      />

      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />
    </>
  );
}
