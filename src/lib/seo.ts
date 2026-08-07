import type { Metadata } from "next";
import { getFamilyPlanPrice, getPlans } from "@/lib/plan-pricing";

export const siteConfig = {
  name: "PortugalIPTV",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.portugaliptvpro.shop").replace(/\/$/, ""),
  locale: "pt_PT",
  language: "pt-PT",
  country: "Portugal",
  defaultTitle: "IPTV Portugal — PortugalIPTV | canais PT e desporto",
  defaultDescription:
    "IPTV Portugal com a PortugalIPTV: canais PT, Sport TV, VOD e planos com 1–3 ligações. Ativação com suporte em português.",
  /** Absolute URL for default social / Open Graph image (1200×630-class). */
  ogImage: "/portugaliptv-imagem-open-graph.jpg",
};

function absoluteOgImage(): string {
  return new URL(siteConfig.ogImage, siteConfig.url).toString();
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
};

/** Unique absolute title + per-URL canonical/OG. Avoids title-template doubling. */
export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  image,
}: BuildMetadataInput): Metadata {
  const pageTitle = title.includes("PortugalIPTV") ? title : `${title} | PortugalIPTV`;
  const canonical =
    !path || path === "/"
      ? siteConfig.url
      : `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
  const ogImageUrl = image
    ? image.startsWith("http")
      ? image
      : new URL(image, siteConfig.url).toString()
    : absoluteOgImage();

  return {
    title: { absolute: pageTitle },
    description,
    alternates: {
      canonical,
      languages: { "pt-PT": canonical },
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — IPTV Portugal`,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  const logo = absoluteOgImage();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo,
    image: logo,
    description: siteConfig.defaultDescription,
    email: "support@portugaliptvpro.shop",
    areaServed: {
      "@type": "Country",
      name: "Portugal",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@portugaliptvpro.shop",
      contactType: "customer support",
      availableLanguage: ["Portuguese", "English"],
      areaServed: "PT",
    },
  };
}

/** WebSite without fake SearchAction (no on-site search UI). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    description: siteConfig.defaultDescription,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

/** Aggregate offer prices derived from live plan env/defaults — never hardcode fake floors. */
export function serviceJsonLd() {
  const { one, two } = getPlans();
  const allPrices = [...one, ...two, { price: getFamilyPlanPrice() }].map((p) => p.price);
  const lowPrice = Math.min(...allPrices);
  const highPrice = Math.max(...allPrices);
  const offerCount = one.length + two.length + 1;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Serviço IPTV Portugal — PortugalIPTV",
    serviceType: "IPTV Subscription",
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: {
      "@type": "Country",
      name: "Portugal",
    },
    description:
      "Serviço IPTV em Portugal com canais em direto, desporto, VOD e qualidade até 4K. Planos mensais e anuais com ativação rápida.",
    url: `${siteConfig.url}/subscriptions`,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: String(Math.round(lowPrice)),
      highPrice: String(Math.round(highPrice)),
      offerCount,
      url: `${siteConfig.url}/subscriptions`,
      availability: "https://schema.org/InStock",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).toString(),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

type OfferPlan = {
  id: string;
  label: string;
  price: number;
};

/** Digital subscription return policy — must stay aligned with /refund-policy. */
function digitalReturnPolicyJsonLd() {
  return {
    "@type": "MerchantReturnPolicy",
    "@id": `${siteConfig.url}/refund-policy#policy`,
    applicableCountry: "PT",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 7,
    returnFees: "https://schema.org/FreeReturn",
    url: `${siteConfig.url}/refund-policy`,
  };
}

/**
 * Product + Offer schema — use on /subscriptions only to avoid duplicate Products.
 * Digital IPTV: include image + return policy; mark no physical shipping (doesNotShip).
 */
export function productOffersJsonLd(plans: OfferPlan[]) {
  const image = absoluteOgImage();
  const subscriptionsUrl = `${siteConfig.url}/subscriptions`;

  return plans.map((plan) => {
    const productId = `${subscriptionsUrl}#plan-${plan.id}`;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": productId,
      name: `Plano PortugalIPTV ${plan.label}`,
      description: `Subscrição IPTV Portugal (${plan.label}). Canais em direto, desporto e streaming até 4K consoante a rede. Entrega digital (credenciais por email).`,
      image: [image],
      sku: `portugaliptv-${plan.id}`,
      brand: {
        "@type": "Brand",
        name: siteConfig.name,
      },
      category: "IPTV Subscription",
      url: productId,
      offers: {
        "@type": "Offer",
        url: subscriptionsUrl,
        priceCurrency: "EUR",
        price: String(Math.round(plan.price)),
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        areaServed: {
          "@type": "Country",
          name: "Portugal",
        },
        /** Digital goods — no physical parcel shipping. */
        shippingDetails: {
          "@type": "OfferShippingDetails",
          doesNotShip: true,
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "PT",
          },
        },
        hasMerchantReturnPolicy: digitalReturnPolicyJsonLd(),
      },
    };
  });
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const url = new URL(input.path, siteConfig.url).toString();
  const image = input.image
    ? input.image.startsWith("http")
      ? input.image
      : new URL(input.image, siteConfig.url).toString()
    : absoluteOgImage();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    inLanguage: siteConfig.language,
    mainEntityOfPage: url,
    image: [image],
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteOgImage(),
      },
    },
  };
}

export function howToJsonLd(input: {
  name: string;
  description: string;
  path: string;
  steps: { title: string; body: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    inLanguage: siteConfig.language,
    url: new URL(input.path, siteConfig.url).toString(),
    step: input.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
    })),
  };
}
