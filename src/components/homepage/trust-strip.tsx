import { Layers, MapPin, PhoneCall, Users } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

const items = [
  { icon: Users, title: "Една бригада за целия процес", text: "Без отделни изпълнители за всеки етап." },
  { icon: Layers, title: "От разчистване до завършен ремонт", text: "Поемаме обекта от началото до края." },
  { icon: MapPin, title: "София и София-област", text: "Работим в града и околните населени места." },
  { icon: PhoneCall, title: "Директна връзка за оферта", text: "Обаждате се и говорите директно с нас." },
];

export function TrustStrip() {
  return (
    <section aria-label="Предимства" className="border-y border-line bg-paper">
      <ul className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`flex gap-4 py-6 sm:py-8 lg:px-6 ${i > 0 ? "border-t border-line sm:border-t-0" : ""} ${
              i % 2 === 1 ? "sm:border-l sm:pl-6" : ""
            } ${i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} ${
              i === 0 ? "lg:pl-0" : ""
            } border-line`}
          >
            <Reveal from="up" delay={i * 90} duration={780} className="flex gap-4">
              <Icon className="mt-0.5 size-6 shrink-0 text-brand-deep" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="font-bold tracking-tight text-ink">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
