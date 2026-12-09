import type { Metadata } from "next";
import { socialLinks } from "@/data/content";
import { siteConfig } from "@/lib/site";

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const base = siteConfig.url.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function clipText(value: string, max = 155) {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  const base = (space > 80 ? cut.slice(0, space) : cut).replace(/[.,;:\s]+$/, "");
  return `${base}…`;
}

type PageMeta = {
  title?: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image ?? siteConfig.ogImage);
  const pageTitle = title ?? siteConfig.defaultTitle;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.ogLocale,
      url,
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      images: [{ url: imageUrl, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitter,
      title: pageTitle,
      description,
      images: [imageUrl],
    },
  };
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Manufacturer"],
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/images/logo.webp"),
    image: absoluteUrl(siteConfig.ogImage),
    email: siteConfig.email,
    telephone: siteConfig.phoneE164,
    foundingDate: "2021",
    description: siteConfig.defaultDescription,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "United States" },
    sameAs: socialLinks.map((item) => item.href),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneE164,
      email: siteConfig.email,
      contactType: "sales",
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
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
  sku?: string;
  brand?: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images.filter(Boolean).map((image) => absoluteUrl(image)),
    url: absoluteUrl(product.path),
    brand: { "@type": "Brand", name: product.brand || siteConfig.shortName },
    ...(product.category ? { category: product.category } : {}),
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function contactPageJsonLd(page: { title: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: page.title,
    url: absoluteUrl(page.path),
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      address: postalAddress(),
    },
  };
}
