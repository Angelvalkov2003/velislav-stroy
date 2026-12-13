import type { Metadata } from "next";

import type { Faq, Service } from "./services";
import { siteConfig } from "./site-config";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}

export function buildMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const image = { ...siteConfig.ogImage };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...siteConfig.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

const businessId = `${siteConfig.url}/#business`;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": businessId,
    name: siteConfig.name,
    alternateName: [siteConfig.legalName, "Велислав строй", "Velislav Stroy ремонт София"],
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone.e164,
    image: absoluteUrl(siteConfig.ogImage.url),
    logo: absoluteUrl("/icon.png"),
    sameAs: [siteConfig.facebook],
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    knowsLanguage: "bg",
    knowsAbout: [
      "ремонт София",
      "слагане на бойлери",
      "ремонт на баня",
      "къртене",
      "разчистване",
      "извозване на строителни отпадъци",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги на Velislav Stroy",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Разчистване" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Къртене и демонтаж" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Извозване на отпадъци" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Основни и цялостни ремонти" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ремонт на баня" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Слагане и монтаж на бойлери" } },
      ],
    },
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: absoluteUrl(service.path),
    provider: { "@id": businessId },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.groups
        .flatMap((g) => g.items)
        .map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.title } })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
