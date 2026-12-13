import { CtaBand } from "@/components/contact/cta-band";
import { FeaturedWork } from "@/components/homepage/featured-work";
import { Hero } from "@/components/homepage/hero";
import { HomeFaq, homeFaqs } from "@/components/homepage/home-faq";
import { Process } from "@/components/homepage/process";
import { ServiceArea } from "@/components/homepage/service-area";
import { ServicesOverview } from "@/components/homepage/services-overview";
import { TrustStrip } from "@/components/homepage/trust-strip";
import { WhyUs } from "@/components/homepage/why-us";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Velislav Stroy (Велислав Строй) – ремонт София, бойлери, къртене и разчистване",
  description:
    "Velislav Stroy – Велислав Строй. Ремонт София и София-област: слагане на бойлери, ремонт на баня, къртене, разчистване и извозване. Обадете се на 0889 024 163.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesOverview />
      <Process />
      <FeaturedWork />
      <WhyUs />
      <ServiceArea />
      <HomeFaq />
      <CtaBand location="home" />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
