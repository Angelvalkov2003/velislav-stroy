import { Phone } from "lucide-react";

import { ViberIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site-config";

type Tone = "light" | "dark";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-bold tracking-tight transition-colors duration-200 select-none";

const sizes: Record<Size, string> = {
  md: "h-12 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

type ButtonProps = {
  location: string;
  label?: string;
  size?: Size;
  tone?: Tone;
  className?: string;
};

export function CallButton({ location, label = "Обади се сега", size = "md", tone = "light", className = "" }: ButtonProps) {
  const colors =
    tone === "light"
      ? "bg-brand-deep text-white hover:bg-ink"
      : "bg-brand text-ink hover:bg-white";
  return (
    <a
      href={siteConfig.phone.href}
      data-track="phone_click"
      data-track-location={location}
      className={`${base} ${sizes[size]} ${colors} ${className}`}
    >
      <Phone className="size-[1.1em] shrink-0" strokeWidth={2.4} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function ViberButton({ location, label = "Пиши ни във Viber", size = "md", tone = "light", className = "" }: ButtonProps) {
  const colors =
    tone === "light"
      ? "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white"
      : "border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink";
  return (
    <a
      href={siteConfig.viber.href}
      data-track="viber_click"
      data-track-location={location}
      className={`${base} ${sizes[size]} ${colors} ${className}`}
    >
      <ViberIcon className="size-[1.25em] shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export function PhoneNumber({ location, className = "" }: { location: string; className?: string }) {
  return (
    <a
      href={siteConfig.phone.href}
      data-track="phone_click"
      data-track-location={location}
      className={`tabular whitespace-nowrap transition-colors hover:text-brand ${className}`}
      aria-label={`Обадете се на ${siteConfig.phone.display}`}
    >
      {siteConfig.phone.display}
    </a>
  );
}
