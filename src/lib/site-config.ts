function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;
  return "http://localhost:3000";
}

const phoneE164 = "+359889024163";

export const siteConfig = {
  name: "Velislav Stroy",
  legalName: "Велислав Строй",
  url: resolveSiteUrl(),
  locale: "bg_BG",
  tagline: "Разчистване • Къртене • Ремонти • Извозване",
  promise: "Една бригада. От празното помещение до готовия ремонт.",
  description:
    "Разчистване, къртене, извозване на строителни отпадъци и цялостни ремонти в София и София-област. Една бригада – от празното помещение до готовия ремонт.",
  area: "София и София-област",
  areaServed: ["София", "София-област"],
  phone: {
    display: "0889 024 163",
    e164: phoneE164,
    href: `tel:${phoneE164}`,
  },
  viber: {
    href: `viber://chat?number=${encodeURIComponent(phoneE164)}`,
  },
  facebook: "https://www.facebook.com/profile.php?id=100066671423361",
  ogImage: {
    url: "/og-image.jpg",
    width: 1024,
    height: 1024,
    alt: "Velislav Stroy – лого",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Начало", href: "/" },
  { label: "Услуги", href: "/#uslugi" },
  { label: "Галерия", href: "/galeriya" },
  { label: "Защо нас", href: "/#zashto-nas" },
  { label: "Контакти", href: "/kontakti" },
];
