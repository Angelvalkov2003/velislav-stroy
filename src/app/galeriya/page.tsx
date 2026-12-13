import { CtaBand } from "@/components/contact/cta-band";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { galleryImages } from "@/lib/gallery";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Галерия – снимки от ремонти и обекти в София",
  description:
    "Снимки от реални обекти на Velislav Stroy: ремонти на бани, декоративни мазилки, окачени тавани, ВиК и електроинсталации в София и София-област.",
  path: "/galeriya",
});

export default function GalleryPage() {
  return (
    <>
      <section aria-labelledby="gallery-title" className="pt-8 pb-20 sm:pt-10 sm:pb-28">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Начало", path: "/" },
              { name: "Галерия", path: "/galeriya" },
            ]}
          />
          <div className="mt-10 grid gap-6 border-b border-line pb-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:pb-14">
            <div className="lg:col-span-7">
              <Reveal from="down" immediate>
                <p className="eyebrow">Галерия</p>
              </Reveal>
              <Reveal from="left" immediate delay={80} duration={960}>
                <h1 id="gallery-title" className="display mt-5 text-[2.4rem] text-ink xs:text-5xl sm:text-6xl lg:text-[4.25rem]">
                  Нашата работа
                </h1>
              </Reveal>
            </div>
            <Reveal from="up" immediate delay={220} className="max-w-md lg:col-span-5 lg:justify-self-end">
              <p className="text-lg leading-relaxed text-ink-soft">
                {galleryImages.length} снимки от обекти – бани, стени, тавани, ВиК и електроинсталации. Докоснете снимка,
                за да я разгледате на цял екран.
              </p>
            </Reveal>
          </div>
          <div className="mt-10">
            <GalleryGrid images={galleryImages} />
          </div>
        </div>
      </section>
      <CtaBand
        location="gallery"
        title="Харесвате това, което виждате?"
        text="Обадете се и ни разкажете за вашия обект – от разчистването до последния детайл."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Галерия – Velislav Stroy",
          url: absoluteUrl("/galeriya"),
          image: galleryImages.map((img) => ({
            "@type": "ImageObject",
            contentUrl: absoluteUrl(img.src.src),
            description: img.alt,
          })),
        }}
      />
    </>
  );
}
