import { contact } from "@/data/content";

export const siteConfig = {
  code: "Usa" as const,
  name: "METMA USA LTD.",
  shortName: "METMA USA",
  locale: "en",
  ogLocale: "en_US",
  domain: "metma-usa.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://metma-usa.com",
  email: contact.email,
  phone: contact.phone,
  phoneE164: "+18478686520",
  twitter: "@salesmetma",
  defaultTitle: "METMA USA | Easter Egg Dyes & Coloring Kits",
  defaultDescription:
    "Easter egg dyes, coloring kits, children's sets, retail displays and egg decoration from METMA USA LTD. in Park Ridge, Illinois.",
  ogImage: "/images/classic-kits.webp",
  address: {
    street: "444 N Northwest Hwy Ste 345",
    city: "Park Ridge",
    region: "IL",
    postalCode: "60068",
    country: "US",
  },
};

export const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5080";
