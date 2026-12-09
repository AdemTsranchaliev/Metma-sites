import type { Metadata } from "next";
import { siteAssetUrl } from "@/lib/media";
import { siteConfig } from "@/lib/site";

/** Canonical absolute URL with trailing slash (matches static export). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;

  const base = siteConfig.url.replace(/\/$/, "");
  const raw = path.startsWith("/") ? path : `/${path}`;
  const hashIndex = raw.indexOf("#");
  const queryIndex = raw.indexOf("?");
  const cut =
    hashIndex === -1
      ? queryIndex
      : queryIndex === -1
        ? hashIndex
        : Math.min(hashIndex, queryIndex);
  const pathname = cut === -1 ? raw : raw.slice(0, cut);
  const suffix = cut === -1 ? "" : raw.slice(cut);

  const isFile = /\.[a-z0-9]{2,5}$/i.test(pathname);
  let normalized = pathname;
  if (!isFile && !normalized.endsWith("/")) {
    normalized = `${normalized}/`;
  }

  if (normalized === "/") return `${base}/${suffix.replace(/^\//, "")}`;
  return `${base}${normalized}${suffix}`;
}

/** Prefer R2/public media URLs for Open Graph and JSON-LD images. */
export function mediaAbsoluteUrl(path?: string): string {
  if (!path) return siteConfig.ogImage;
  if (/^https?:\/\//i.test(path)) return path;
  return siteAssetUrl(path);
}

type PageMeta = {
  title?: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  keywords?: string | string[];
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  noIndex = false,
  keywords,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = mediaAbsoluteUrl(image ?? siteConfig.ogImage);
  const pageTitle = title ?? siteConfig.defaultTitle;

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: siteConfig.ogLocale,
      url,
      siteName: siteConfig.legalName,
      title: pageTitle,
      description,
      images: [
        {
          url: imageUrl,
          alt: pageTitle,
          width: 1200,
          height: 630,
        },
      ],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: publishedTime, authors: [siteConfig.legalName] }
        : {}),
    } as Metadata["openGraph"],
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Manufacturer"],
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
    name: siteConfig.legalName,
    alternateName: ["МЕТМА", "Metma", "Metma OOD"],
    url: absoluteUrl("/"),
    logo: mediaAbsoluteUrl(siteConfig.logo),
    image: mediaAbsoluteUrl(siteConfig.ogImage),
    email: siteConfig.email,
    telephone: siteConfig.mobileE164,
    description: siteConfig.defaultDescription,
    foundingLocation: {
      "@type": "Place",
      name: "Пазарджик",
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.address.city,
        addressCountry: siteConfig.address.country,
      },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: {
      "@type": "Country",
      name: "Bulgaria",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.mobileE164,
        contactType: "sales",
        areaServed: "BG",
        availableLanguage: ["Bulgarian", "bg"],
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneE164,
        contactType: "customer service",
        areaServed: "BG",
        availableLanguage: ["Bulgarian", "bg"],
      },
    ],
    sameAs: [],
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Manufacturer"],
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#localbusiness`,
    name: siteConfig.legalName,
    image: mediaAbsoluteUrl(siteConfig.ogImage),
    url: absoluteUrl("/"),
    telephone: siteConfig.mobileE164,
    email: siteConfig.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.1928,
      longitude: 24.3334,
    },
    parentOrganization: {
      "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#website`,
    name: siteConfig.legalName,
    alternateName: "МЕТМА механизми",
    url: absoluteUrl("/"),
    inLanguage: "bg-BG",
    description: siteConfig.defaultDescription,
    publisher: {
      "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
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
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  path: string;
  images: string[];
  category?: string;
  sku?: string;
}) {
  const url = absoluteUrl(product.path);
  const images = product.images.filter(Boolean).map((image) => mediaAbsoluteUrl(image));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images,
    url,
    sku: product.sku ?? product.path.split("/").filter(Boolean).pop(),
    brand: { "@type": "Brand", name: siteConfig.shortName },
    ...(product.category ? { category: product.category } : {}),
    manufacturer: {
      "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
      "@type": "Organization",
      name: siteConfig.legalName,
      url: absoluteUrl("/"),
    },
    countryOfOrigin: {
      "@type": "Country",
      name: "Bulgaria",
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/kontakti?produkt=${encodeURIComponent(product.name)}`),
      priceCurrency: "BGN",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.legalName,
      },
    },
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  image?: string;
  datePublished: string;
  body?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    ...(article.image ? { image: mediaAbsoluteUrl(article.image) } : {}),
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    inLanguage: "bg-BG",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(article.path),
    },
    ...(article.body ? { articleBody: article.body } : {}),
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: mediaAbsoluteUrl(siteConfig.logo),
      },
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Контакти",
    url: absoluteUrl("/kontakti"),
    inLanguage: "bg-BG",
    mainEntity: {
      "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
    },
  };
}
