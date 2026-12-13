import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FeaturedGallery } from "@/components/gallery/featured-gallery";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryImages } from "@/lib/gallery";

export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="work-title" eyebrow="Галерия" title="Снимки от нашите обекти" className="lg:col-span-7" />
          <Reveal from="up" delay={160} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-md text-lg leading-relaxed text-ink-soft">
              Бани, декоративни мазилки, окачени тавани, ВиК и електроинсталации – работа, заснета на място.
            </p>
            <Link href="/galeriya" className="group mt-5 inline-flex items-center gap-2 font-bold text-ink">
              <span className="border-b-2 border-brand pb-0.5">Цялата галерия – {galleryImages.length} снимки</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 lg:mt-16">
          <FeaturedGallery images={galleryImages} />
        </div>
      </div>
    </section>
  );
}
