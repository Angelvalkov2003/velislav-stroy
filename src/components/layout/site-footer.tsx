import Image from "next/image";
import Link from "next/link";

import logoMark from "@/assets/logo-mark.png";
import { FacebookIcon, ViberIcon } from "@/components/ui/icons";
import { mainNav, siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5 lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Velislav Stroy – начало">
            <span className="bg-white p-1.5">
              <Image src={logoMark} alt="" width={48} height={36} className="h-9 w-auto" />
            </span>
            <span className="text-base font-extrabold tracking-[0.08em] text-white">VELISLAV STROY</span>
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            Разчистване, къртене, извозване и цялостни ремонти на жилища и помещения. Една бригада – от празното
            помещение до готовия ремонт.
          </p>
          <p className="mt-6 text-sm font-semibold text-white">{siteConfig.area}</p>
        </div>

        <nav aria-label="Услуги" className="md:col-span-3 lg:col-span-3 lg:col-start-5">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Услуги</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.path} className="transition-colors hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Страници" className="md:col-span-4 lg:col-span-2">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Навигация</h2>
          <ul className="mt-5 space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-12 lg:col-span-3">
          <h2 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Контакт</h2>
          <a
            href={siteConfig.phone.href}
            data-track="phone_click"
            data-track-location="footer"
            className="tabular mt-5 block text-3xl font-extrabold tracking-tight text-white transition-colors hover:text-brand"
          >
            {siteConfig.phone.display}
          </a>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={siteConfig.viber.href}
                data-track="viber_click"
                data-track-location="footer"
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <ViberIcon className="size-5" />
                Пишете ни във Viber
              </a>
            </li>
            <li>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                data-track="facebook_click"
                data-track-location="footer"
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <FacebookIcon className="size-5" />
                Facebook
                <span className="sr-only">(отваря се в нов прозорец)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Всички права запазени.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
