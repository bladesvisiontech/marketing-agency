import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";

export const SITE_URL = "https://www.inmotionteam.com";
export const SITE_NAME = "Inmotion";
export const PRODUCT_NAME = "Inmotion Voice";

/** Datos de contacto públicos (también en footer.contacto de los mensajes) */
export const CONTACT = {
  email: "inmotionteam01@gmail.com",
  telephone: "+1-281-200-8999",
  city: "Houston",
  region: "TX",
  country: "US",
};

/** URL absoluta de una ruta interna (en español, sin idioma) */
export const abs = (locale: Locale, path: string) => SITE_URL + href(locale, path);

const OG_LOCALE: Record<Locale, string> = { es: "es_US", en: "en_US" };

/** Metadatos de una página: title, description, canonical, hreflang ES/EN, Open Graph y Twitter. */
export function pageMeta(locale: Locale, seo: { title: string; description: string }, path: string): Metadata {
  const other: Locale = locale === "es" ? "en" : "es";
  // Imagen de marca por idioma (src/app/[locale]/opengraph-image.tsx); las internas no la heredan solas
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: seo.title };
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: href(locale, path),
      languages: { "es-US": href("es", path), "en-US": href("en", path), "x-default": href("en", path) },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: href(locale, path),
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[other]],
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [image] },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  };
}
