import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FacebookIcon, ViberIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { getImage } from "@/lib/gallery";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Контакти Velislav Stroy – ремонт София и бойлери",
  description:
    "Обадете се на Велислав Строй (Velislav Stroy) на 0889 024 163 за ремонт София, слагане на бойлери, къртене и разчистване. Viber на същия номер.",
  path: "/kontakti",
});

export default function ContactPage() {
  const photo = getImage("maistor-proverka-stena");
  return (
    <>
      <section aria-labelledby="contact-title" className="pt-8 pb-20 sm:pt-10 sm:pb-28">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Начало", path: "/" },
              { name: "Контакти", path: "/kontakti" },
            ]}
          />
          <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal from="down" immediate>
                <p className="eyebrow">Контакти</p>
              </Reveal>
              <Reveal from="left" immediate delay={80} duration={960}>
                <h1 id="contact-title" className="display mt-5 text-[2.4rem] text-ink xs:text-5xl sm:text-6xl lg:text-[4.25rem]">
                  Обадете се за оферта
                </h1>
              </Reveal>
              <Reveal from="up" immediate delay={240}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  Най-бързият начин да обсъдим обекта е по телефона. Можете да ни пишете и във Viber – изпратете снимки на
                  помещението и кратко описание на дейностите.
                </p>
              </Reveal>

              <div className="mt-12 divide-y divide-line border-y border-line">
                <a
                  href={siteConfig.phone.href}
                  data-track="phone_click"
                  data-track-location="contact-page"
                  className="group flex items-center justify-between gap-6 py-7"
                >
                  <span className="flex items-center gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center bg-brand-deep text-white">
                      <Phone className="size-5" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-muted">Телефон</span>
                      <span className="tabular block text-[1.75rem] font-extrabold tracking-tight text-ink transition-colors group-hover:text-brand-deep xs:text-3xl sm:text-4xl">
                        {siteConfig.phone.display}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="hidden size-6 text-muted transition-colors group-hover:text-ink sm:block" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.viber.href}
                  data-track="viber_click"
                  data-track-location="contact-page"
                  className="group flex items-center justify-between gap-6 py-7"
                >
                  <span className="flex items-center gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center border border-line text-ink">
                      <ViberIcon className="size-6" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-muted">Viber</span>
                      <span className="block text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand-deep sm:text-2xl">
                        Пишете ни във Viber
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="hidden size-6 text-muted transition-colors group-hover:text-ink sm:block" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="facebook_click"
                  data-track-location="contact-page"
                  className="group flex items-center justify-between gap-6 py-7"
                >
                  <span className="flex items-center gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center border border-line text-ink">
                      <FacebookIcon className="size-6" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-muted">Facebook</span>
                      <span className="block text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand-deep sm:text-2xl">
                        Velislav Stroy във Facebook
                      </span>
                      <span className="sr-only">(отваря се в нов прозорец)</span>
                    </span>
                  </span>
                  <ArrowUpRight className="hidden size-6 text-muted transition-colors group-hover:text-ink sm:block" aria-hidden="true" />
                </a>
                <div className="flex items-center gap-5 py-7">
                  <span className="flex size-12 shrink-0 items-center justify-center border border-line text-ink">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-muted">Район</span>
                    <span className="block text-xl font-bold tracking-tight text-ink sm:text-2xl">{siteConfig.area}</span>
                  </span>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Връзката през Viber се отваря, ако приложението е инсталирано на устройството ви. Ако не е, обадете се
                директно на {siteConfig.phone.display}.
              </p>
            </div>

            <aside className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-paper lg:aspect-[4/5]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <h2 className="text-xs font-bold tracking-[0.16em] text-muted uppercase">Какво да подготвите за разговора</h2>
                <ul className="mt-4 space-y-2 leading-relaxed text-ink-soft">
                  <li>Вида на обекта и населеното място</li>
                  <li>Какви дейности са необходими</li>
                  <li>Етаж и наличие на асансьор при изнасяне</li>
                  <li>Снимки на помещението, ако пишете във Viber</li>
                </ul>
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <h2 className="text-xs font-bold tracking-[0.16em] text-muted uppercase">Услуги</h2>
                <ul className="mt-4 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={s.path} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-brand">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
