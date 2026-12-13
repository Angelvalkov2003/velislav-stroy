"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

import logoMark from "@/assets/logo-mark.png";
import { CallButton, ViberButton } from "@/components/contact/contact-links";
import { mainNav, siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2 min-[360px]:gap-3"
    >
      <Image src={logoMark} alt="" width={59} height={44} className="h-9 w-auto min-[360px]:h-10 sm:h-11" loading="eager" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.8rem] font-extrabold tracking-[0.05em] text-ink min-[360px]:text-[0.95rem] min-[360px]:tracking-[0.08em] sm:text-base">
          VELISLAV STROY
        </span>
        <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.04em] text-muted">Ремонти · София</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const closeMenu = () => setMenuOpen(false);
  const onServicesBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
  };

  return (
    <>
      <div className="hidden bg-ink text-white/75 lg:block">
        <div className="wrap flex h-9 items-center justify-between text-xs font-semibold tracking-[0.06em]">
          <p className="uppercase">{siteConfig.tagline}</p>
          <p>
            Обслужваме <span className="text-white">{siteConfig.area}</span>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${
          scrolled || menuOpen ? "shadow-[0_1px_0_var(--color-line)]" : ""
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-3 max-[359px]:px-4 sm:h-[4.75rem] sm:gap-6">
          <Brand onClick={closeMenu} />

          <nav aria-label="Основна навигация" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.label === "Услуги" ? (
                  <li key={item.href}>
                    <div
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onBlur={onServicesBlur}
                    >
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls="services-menu"
                        onClick={() => setServicesOpen((v) => !v)}
                        className={`flex h-11 items-center gap-1 px-3.5 text-[0.9375rem] font-semibold transition-colors hover:text-brand-deep ${
                          pathname.startsWith("/uslugi") ? "text-brand-deep" : "text-ink"
                        }`}
                      >
                        Услуги
                        <ChevronDown
                          className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id="services-menu"
                        className={`absolute top-full left-1/2 w-[22rem] -translate-x-1/2 pt-2 ${servicesOpen ? "block" : "hidden"}`}
                      >
                        <ul className="border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgb(12_20_36/0.35)]">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={s.path}
                                onClick={() => setServicesOpen(false)}
                                className="flex items-baseline gap-4 px-4 py-3 transition-colors hover:bg-paper"
                              >
                                <span className="tabular text-xs font-bold text-brand-deep">{s.index}</span>
                                <span className="font-semibold text-ink">{s.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex h-11 items-center px-3.5 text-[0.9375rem] font-semibold transition-colors hover:text-brand-deep ${
                        isActive(item.href) ? "text-brand-deep" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-5">
            <a
              href={siteConfig.phone.href}
              data-track="phone_click"
              data-track-location="header"
              className="hidden flex-col items-end leading-tight xl:flex"
            >
              <span className="text-[0.6875rem] font-semibold tracking-[0.08em] text-muted uppercase">Обадете се</span>
              <span className="tabular text-lg font-extrabold tracking-tight text-ink transition-colors hover:text-brand-deep">
                {siteConfig.phone.display}
              </span>
            </a>
            <div className="hidden sm:block">
              <CallButton location="header" label="Обади се" />
            </div>
            <a
              href={siteConfig.phone.href}
              data-track="phone_click"
              data-track-location="header-mobile"
              className="flex size-11 items-center justify-center bg-brand-deep text-white sm:hidden"
              aria-label={`Обадете се на ${siteConfig.phone.display}`}
            >
              <Phone className="size-5" strokeWidth={2.4} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Затвори менюто" : "Отвори менюто"}
              className="flex size-11 items-center justify-center border border-line text-ink lg:hidden"
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden={!menuOpen}
          className={`fixed inset-0 top-16 z-30 bg-ink/35 transition-opacity duration-300 sm:top-[4.75rem] lg:hidden ${
            menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={closeMenu}
        />

        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Мобилна навигация"
          inert={!menuOpen ? true : undefined}
          className={`fixed inset-y-0 right-0 z-40 flex w-[min(100%,22rem)] flex-col border-l border-line bg-white shadow-[-24px_0_48px_-28px_rgb(12_20_36/0.35)] transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[24rem] lg:hidden ${
            menuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:h-[4.75rem] sm:px-6">
            <p className="text-sm font-bold tracking-[0.08em] text-ink uppercase">Меню</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Затвори менюто"
              className="flex size-11 items-center justify-center border border-line text-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Мобилна навигация" className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6 sm:px-6">
            <ul className="divide-y divide-line border-b border-line">
              {mainNav.map((item, i) => (
                <li
                  key={item.href}
                  className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    menuOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                  }`}
                  style={{ transitionDelay: menuOpen ? `${120 + i * 55}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-center py-4 text-2xl font-bold tracking-tight ${
                      isActive(item.href) ? "text-brand-deep" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`mt-auto pt-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: menuOpen ? `${120 + mainNav.length * 55}ms` : "0ms" }}
            >
              <p className="text-sm font-semibold text-muted">Обадете се за оферта</p>
              <a
                href={siteConfig.phone.href}
                data-track="phone_click"
                data-track-location="mobile-menu"
                className="tabular mt-1 block text-[2rem] font-extrabold tracking-tight text-ink"
              >
                {siteConfig.phone.display}
              </a>
              <div className="mt-5 grid gap-3 xs:grid-cols-2">
                <CallButton location="mobile-menu" label="Обади се" />
                <ViberButton location="mobile-menu" label="Viber" />
              </div>
              <p className="mt-6 text-sm text-muted">{siteConfig.area}</p>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
