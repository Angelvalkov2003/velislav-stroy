import type { Metadata } from "next";
import Link from "next/link";

import { CallButton } from "@/components/contact/contact-links";

export const metadata: Metadata = {
  title: "Страницата не е намерена",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="wrap py-24 sm:py-32">
      <p className="eyebrow">Грешка 404</p>
      <h1 className="display mt-5 max-w-3xl text-[2.4rem] text-ink sm:text-6xl">Тази страница не съществува</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
        Възможно е адресът да е сгрешен или страницата да е преместена.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link href="/" className="inline-flex h-12 items-center justify-center border border-ink px-6 font-bold text-ink hover:bg-ink hover:text-white">
          Към началната страница
        </Link>
        <CallButton location="404" />
      </div>
    </section>
  );
}
