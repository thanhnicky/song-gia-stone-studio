import { SITE } from "./site";
import { PRICE_PER_M2, servicePrice } from "./pricing";

export type Crumb = { name: string; path: string };
export type Faq = { q: string; a: string };

type HeadInput = {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: string;
  jsonLd?: object[];
};

export function pageHead({
  path,
  title,
  description,
  type = "website",
  image,
  jsonLd = [],
}: HeadInput) {
  const url = `${SITE.url}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...data }),
    })),
  };
}

export const localBusinessLd = () => ({
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.businessName,
  url: SITE.url,
  telephone: SITE.phoneE164,
  areaServed: [
    {
      "@type": "City",
      name: "Thành phố Hồ Chí Minh",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận 12",
    },
    {
      "@type": "AdministrativeArea",
      name: "Huyện Hóc Môn",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận Gò Vấp",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận Tân Bình",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận Bình Tân",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận Phú Nhuận",
    },
    {
      "@type": "AdministrativeArea",
      name: "Quận Tân Phú",
    },
  ],
  priceRange: `${PRICE_PER_M2.min} đến ${PRICE_PER_M2.max} VND/m²`,
  sameAs: [SITE.zaloHref],
  ...(SITE.address
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address,
          addressLocality: "Thành phố Hồ Chí Minh",
          addressCountry: "VN",
        },
      }
    : {}),
  ...(SITE.email ? { email: SITE.email } : {}),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "08:00",
    closes: "17:30",
  },
});

export const serviceLd = (name: string, description: string, path: string) => ({
  "@type": "Service",
  "@id": `${SITE.url}${path}#service`,
  name,
  description,
  url: `${SITE.url}${path}`,
  areaServed: "Thành phố Hồ Chí Minh",
  provider: {
    "@id": `${SITE.url}/#business`,
    "@type": "HomeAndConstructionBusiness",
    name: SITE.businessName,
  },
  ...(path !== "/son-cot-gia-da"
    ? {
        offers: {
          "@type": "Offer",
          url: `${SITE.url}${path}`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "VND",
            minPrice: servicePrice(path).min,
            maxPrice: servicePrice(path).max,
            unitText: "m²",
          },
        },
      }
    : {}),
});

export const faqLd = (faqs: readonly Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (crumbs: readonly Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Trang chủ", path: "/" }, ...crumbs].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE.url}${c.path}`,
  })),
});

export const howToLd = (name: string, steps: readonly { name: string; text: string }[]) => ({
  "@type": "HowTo",
  name,
  step: steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.text,
  })),
});
