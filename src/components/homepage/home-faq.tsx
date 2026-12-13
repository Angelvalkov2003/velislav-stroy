import Link from "next/link";

import { FaqList } from "@/components/ui/faq-list";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Faq } from "@/lib/services";

export const homeFaqs: Faq[] = [
  {
    question: "Какви услуги предлагате?",
    answer:
      "Velislav Stroy (Велислав Строй) прави разчистване, къртене и демонтаж, извозване, основни ремонти в София, ремонт на баня и слагане на бойлери. Не предлагаме сглобяване на мебели.",
  },
  {
    question: "Работите ли в София-област?",
    answer:
      "Да. Работим в София и в населените места от София-област. Обадете се, за да уточним конкретния адрес на обекта.",
  },
  {
    question: "Извозвате ли строителни отпадъци?",
    answer:
      "Да. Изнасяме, товарим и извозваме строителни отпадъци, стари мебели и ненужни вещи от обекта.",
  },
  {
    question: "Слагате ли бойлери?",
    answer:
      "Да. Правим слагане и подмяна на бойлери в София и София-област – като отделна услуга или заедно с ремонт на баня.",
  },
  {
    question: "Може ли да поемете цялостен ремонт?",
    answer:
      "Да. Една бригада поема обекта от разчистването и къртенето до довършителните ремонтни дейности, така че не е нужно да търсите отделни изпълнители.",
  },
  {
    question: "Как да получа оферта?",
    answer:
      "Обадете се на 0889 024 163 или ни пишете във Viber. Опишете обекта и необходимите дейности – ще уточним подробностите и ще ви дадем оферта.",
  },
  {
    question: "Как мога да се свържа с вас?",
    answer: "Най-бързо по телефона на 0889 024 163. Можете да ни пишете и във Viber на същия номер или във Facebook.",
  },
];

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow="Въпроси" title="Често задавани въпроси" />
          <Reveal from="up" delay={180}>
            <p className="mt-6 leading-relaxed text-ink-soft">
              Повече подробности ще намерите на страниците на{" "}
              <Link href="/#uslugi" className="font-semibold text-ink underline decoration-brand underline-offset-4">
                отделните услуги
              </Link>
              .
            </p>
          </Reveal>
        </div>
        <Reveal from="up" delay={120} className="lg:col-span-8">
          <FaqList faqs={homeFaqs} />
        </Reveal>
      </div>
    </section>
  );
}
