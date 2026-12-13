import { siteConfig } from "@/lib/site-config";

import { Reveal } from "@/components/ui/reveal";

import { CallButton, ViberButton } from "./contact-links";

type CtaBandProps = {
  title?: string;
  text?: string;
  location: string;
};

export function CtaBand({
  title = "Предстои ви ремонт или трябва да разчистите имот?",
  text = "Свържете се с нас и обсъдете необходимите дейности. Ще уточним какво трябва да се направи и ще ви дадем оферта.",
  location,
}: CtaBandProps) {
  return (
    <section aria-labelledby={`cta-${location}`} className="relative overflow-hidden bg-brand-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(12.5%-1px),rgb(255_255_255/0.07)_calc(12.5%-1px),rgb(255_255_255/0.07)_12.5%)] lg:block"
      />
      <div className="wrap relative grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-7">
          <Reveal from="left">
            <h2 id={`cta-${location}`} className="display text-[2rem] text-white xs:text-[2.4rem] sm:text-5xl lg:text-[3.6rem]">
              {title}
            </h2>
          </Reveal>
          <Reveal from="up" delay={140}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{text}</p>
          </Reveal>
        </div>
        <Reveal from="right" delay={120} className="lg:col-span-5 lg:pl-8">
          <p className="text-sm font-semibold tracking-[0.12em] text-white/65 uppercase">Обадете се директно</p>
          <a
            href={siteConfig.phone.href}
            data-track="phone_click"
            data-track-location={`cta-${location}`}
            className="tabular mt-2 block text-[2.6rem] leading-none font-extrabold tracking-tight text-white transition-colors hover:text-brand xs:text-5xl sm:text-6xl"
          >
            {siteConfig.phone.display}
          </a>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:max-w-sm">
            <CallButton location={`cta-${location}`} label="Обади се за оферта" size="lg" tone="dark" />
            <ViberButton location={`cta-${location}`} size="lg" tone="dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
