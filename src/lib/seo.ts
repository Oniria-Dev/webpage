import type { Metadata } from "next";
import { products } from "./products";

/** The one origin search engines should index: canonicals, hreflang, sitemap.
 *  With www: the bare domain redirects here. */
export const SITE_URL = "https://www.oniric-labs.com";

/** Every indexable path, without its locale. */
export const paths = [
  "",
  "/products",
  ...products.map((p) => `/products/${p.slug}`),
  "/about",
  "/people",
  "/philosophy",
];

/** The URL of a path in each language, for hreflang. The unprefixed one picks by browser language. */
export const languages = (path: string) => ({
  en: `${SITE_URL}/en${path}`,
  es: `${SITE_URL}/es${path}`,
  "x-default": `${SITE_URL}${path || "/"}`,
});

/** The leading whole sentences that fit in a search result (about 160 characters). */
export const snippet = (text: string) => text.match(/^.{1,159}[.!?](?=\s|$)/)?.[0] ?? text;

/** A page's metadata. Next replaces `openGraph` and `alternates` whole instead of
 *  merging them with the layout's, so each page needs its own full set. */
export function pageMetadata({ locale, path, title, description }: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const isEs = locale === "es";
  return {
    title,
    description,
    alternates: { canonical: url, languages: languages(path) },
    openGraph: {
      type: "website",
      siteName: "Oniric Labs",
      url,
      images: "/opengraph-image.png",
      locale: isEs ? "es_EC" : "en_US",
      alternateLocale: isEs ? "en_US" : "es_EC",
    },
  };
}

/** Tells search engines that Oniric Labs is the company they knew as Oniria Solutions. */
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Oniric Labs",
  alternateName: ["Oniric", "Oniria Solutions", "Oniria"],
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  email: "info@oniric-labs.com",
  sameAs: ["https://www.instagram.com/oniriclabs.ai", "https://github.com/Oniria-Dev"],
};
