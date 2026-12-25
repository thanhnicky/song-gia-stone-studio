import { SITE } from "./site";

export type Crumb = { name: string; path: string };
export type Faq = { q: string; a: string };

type HeadInput = {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  jsonLd?: object[];
};

export function pageHead({ path, title, description, type = "website", jsonLd = [] }: HeadInput) {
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
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneE164,
  areaServed: "Thành phố Hồ Chí Minh",
  priceRange: "400.000 đến 600.000 VND/m²",
  sameAs: [SITE.zaloHref],
  ...(SITE.address ? { address: SITE.address } : {}),
  ...(SITE.email ? { email: SITE.email } : {}),
});

export const serviceLd = (name: string, description: string, path: string) => ({
  "@type": "Service",
  name,
  description,
  url: `${SITE.url}${path}`,
  areaServed: "Thành phố Hồ Chí Minh",
  provider: { "@id": `${SITE.url}/#business`, "@type": "HomeAndConstructionBusiness", name: SITE.name },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "VND",
    lowPrice: 400000,
    highPrice: 600000,
  },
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
