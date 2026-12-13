import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const separate = ["Човек за къртене", "Транспорт за извозване", "Майстор за шпакловка", "Майстор за плочки"];

const steps = [
  { title: "Свързвате се с нас", text: "Обаждате се или ни пишете във Viber и разказвате накратко какво трябва да се направи." },
  { title: "Обсъждаме обекта", text: "Уточняваме състоянието на помещението и необходимите дейности – от разчистването до довършителните работи." },
  { title: "Уточняваме офертата", text: "Договаряме обхвата, цената и организацията на работата, включително сроковете за конкретния обект." },
  { title: "Изпълняваме", text: "Бригадата изпълнява договорените дейности последователно, без да координирате отделни изпълнители." },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-ink py-20 text-white sm:py-28">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="process-title"
              eyebrow="Как работим"
              tone="dark"
              title={
                <>
                  Една бригада –<br className="hidden sm:block" /> от началото до края.
                </>
              }
            />
            <Reveal from="up" delay={200}>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75">
                Не е необходимо да търсите отделно човек за къртене, друг за извозване, трети за шпакловка и четвърти за
                плочки. Поемаме обекта от началото до края.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <Reveal from="right">
              <p className="text-xs font-bold tracking-[0.16em] text-white/50 uppercase">Вместо</p>
              <ul className="mt-4 space-y-2">
                {separate.map((item, i) => (
                  <Reveal key={item} as="li" from="up" delay={120 + i * 90} className="text-xl font-semibold text-white/55 line-through decoration-white/45 sm:text-2xl">
                    {item}
                  </Reveal>
                ))}
              </ul>
              <Reveal from="up" delay={480}>
                <p className="mt-6 border-t border-white/15 pt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Velislav Stroy <span className="text-brand">– един екип</span>
                </p>
              </Reveal>
            </Reveal>
          </div>
        </div>

        <ol className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} as="li" from="up" delay={i * 110} className="border-t border-white/15 pt-7">
              <span className="tabular block text-5xl leading-none font-extrabold tracking-tight text-brand lg:text-6xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
