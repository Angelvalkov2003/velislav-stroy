import { Phone } from "lucide-react";

import { ViberIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site-config";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-[1fr_auto] gap-2 p-2">
        <a
          href={siteConfig.phone.href}
          data-track="phone_click"
          data-track-location="sticky-bar"
          className="flex h-12 items-center justify-center gap-2.5 bg-brand-deep font-bold text-white"
        >
          <Phone className="size-[1.1rem]" strokeWidth={2.4} aria-hidden="true" />
          Обади се
          <span className="tabular font-semibold text-white/75 max-[359px]:hidden">{siteConfig.phone.display}</span>
        </a>
        <a
          href={siteConfig.viber.href}
          data-track="viber_click"
          data-track-location="sticky-bar"
          className="flex h-12 items-center justify-center gap-2 border border-ink/15 px-4 font-bold text-ink"
        >
          <ViberIcon className="size-5" />
          Viber
        </a>
      </div>
    </div>
  );
}
