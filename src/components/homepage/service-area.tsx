import { MapPin } from "lucide-react";

import { PhoneNumber } from "@/components/contact/contact-links";
import { Reveal } from "@/components/ui/reveal";

const properties = ["Апартаменти", "Къщи", "Мазета", "Тавани", "Гаражи", "Складове", "Дворове", "Бани"];

export function ServiceArea() {
  return (
    <section aria-labelledby="area-title" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal from="down">
            <p className="eyebrow">Район на работа</p>
          </Reveal>
          <Reveal from="left" delay={120}>
            <h2 id="area-title" className="display mt-5 text-[2.6rem] text-ink xs:text-5xl sm:text-6xl lg:text-[5rem]">
              София <span className="text-stone">и</span>
              <br />
              София-област
            </h2>
          </Reveal>
          <Reveal from="up" delay={240}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              Работим по обекти в цяла София и в населените места от София-област – от единични помещения до цели
              жилища и къщи.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5">
          <Reveal from="right">
            <p className="text-xs font-bold tracking-[0.16em] text-muted uppercase">Обекти, по които работим</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-line">
              {properties.map((p, i) => (
                <Reveal
                  key={p}
                  as="li"
                  from="up"
                  delay={80 + i * 50}
                  className="flex items-center gap-3 border-b border-line py-3 font-semibold text-ink"
                >
                  <span aria-hidden="true" className="size-1.5 shrink-0 bg-brand" />
                  {p}
                </Reveal>
              ))}
            </ul>
            <div className="mt-10 flex gap-4 border-t border-line pt-6">
              <MapPin className="mt-1 size-5 shrink-0 text-brand-deep" aria-hidden="true" />
              <p className="leading-relaxed text-ink-soft">
                Не сте сигурни дали работим във вашето населено място? Обадете се на{" "}
                <PhoneNumber
                  location="service-area"
                  className="font-bold text-ink underline decoration-brand underline-offset-4"
                />{" "}
                и ще уточним.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
