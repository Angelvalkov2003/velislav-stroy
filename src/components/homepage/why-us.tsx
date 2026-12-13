import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";
import { getImage } from "@/lib/gallery";

const reasons = [
  {
    title: "Цялостно обслужване",
    text: "Разчистване, къртене, извозване и ремонт – всички етапи на обекта се поемат от нас.",
  },
  {
    title: "Един екип за различните етапи",
    text: "Хората, които подготвят помещението, познават обекта и при следващите дейности.",
  },
  {
    title: "Коректно отношение",
    text: "Ясно уточняване на дейностите и офертата, преди да започне работата.",
  },
  {
    title: "Внимание към детайла",
    text: "Отношение към довършителните работи, които правят разликата в крайния резултат.",
  },
  {
    title: "Удобна комуникация",
    text: "Директно по телефона или във Viber – без формуляри и излишно чакане.",
  },
  {
    title: "София и София-област",
    text: "Работим както в града, така и в населените места от областта.",
  },
];

export function WhyUs() {
  const photo = getImage("maistor-koridor");
  return (
    <section id="zashto-nas" aria-labelledby="why-title" className="border-t border-line bg-paper py-20 sm:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="why-title" eyebrow="Защо нас" title="Защо клиентите ни се обаждат" />
            <figure className="mt-10 hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden bg-line">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 30vw, 38vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-20">
          <blockquote className="border-l-2 border-brand pl-6">
            <p className="text-2xl leading-snug font-bold tracking-tight text-ink sm:text-3xl">
              Коректност. Качество. Спазване на договорените срокове.
            </p>
            <footer className="mt-3 text-sm font-semibold text-muted">Принципите, с които работим</footer>
          </blockquote>

          <ol className="mt-14 grid gap-x-10 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <li key={reason.title} className="border-t border-line py-7">
                <span className="tabular text-sm font-bold text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{reason.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{reason.text}</p>
              </li>
            ))}
          </ol>

          <div className="relative mt-6 aspect-[4/3] overflow-hidden bg-line lg:hidden">
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" placeholder="blur" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}
