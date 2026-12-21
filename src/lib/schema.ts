// Datos estructurados (schema.org / JSON-LD) para buscadores y motores de IA.
// Solo datos verificables: ciudad, email y teléfono reales; sin calle, reseñas ni redes (aún no existen).

import type { Locale, Messages } from "@/lib/i18n";
import { SITE_URL, SITE_NAME, PRODUCT_NAME, CONTACT, abs } from "@/lib/seo";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const VOICE_ID = `${SITE_URL}/#inmotion-voice`;
const LANGS = ["en", "es"];
const US = { "@type": "Country", name: "United States" };

const pending = (s: string) => /\[[^\]]+\]/.test(s);
const plain = (s: string) => s.replace(/[▶*]/g, "").trim();

export function organization(m: Messages) {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/inmotion-logo.png` },
    description: m.footer.frase_marca,
    email: CONTACT.email,
    telephone: CONTACT.telephone,
    address: { "@type": "PostalAddress", addressLocality: CONTACT.city, addressRegion: CONTACT.region, addressCountry: CONTACT.country },
    location: { "@type": "Place", name: "Houston, Texas", address: { "@type": "PostalAddress", addressLocality: CONTACT.city, addressRegion: CONTACT.region, addressCountry: CONTACT.country } },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.telephone,
      areaServed: "US",
      availableLanguage: ["English", "Spanish"],
    },
    areaServed: US,
    knowsLanguage: LANGS,
    makesOffer: { "@id": VOICE_ID },
  };
}

export function website(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: locale === "es" ? "es-US" : "en-US",
    publisher: { "@id": ORG_ID },
  };
}

/** Inmotion Voice como servicio con sus planes y precios reales */
export function voiceService(locale: Locale, m: Messages) {
  const plans = m.voice.planes.items.filter((p) => /\d/.test(p.precio) && !pending(p.precio));
  return {
    "@type": "Service",
    "@id": VOICE_ID,
    name: PRODUCT_NAME,
    alternateName: locale === "es" ? "Recepcionista de IA 24/7" : "24/7 AI receptionist",
    serviceType: locale === "es" ? "Recepcionista virtual con inteligencia artificial" : "AI receptionist and answering service",
    description: `${m["inmotion-voice"].seo.description} ${m.voice.crm.propio.texto} ${m.voice.crm.tuyo.texto}`,
    url: abs(locale, "/inmotion-voice"),
    provider: { "@id": ORG_ID },
    areaServed: US,
    availableLanguage: LANGS,
    audience: { "@type": "BusinessAudience", audienceType: locale === "es" ? "Pequeñas y medianas empresas" : "Small and midsize businesses" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: m.voice.planes.eyebrow.replace(/[()]/g, "").trim(),
      itemListElement: plans.map((p) => {
        const price = p.precio.replace(/[^\d.]/g, "");
        return {
          "@type": "Offer",
          name: `${PRODUCT_NAME} ${p.nombre}`,
          description: `${p.setup}. ${p.incluye.join(", ")}.`,
          url: abs(locale, "/inmotion-voice#planes"),
          priceCurrency: "USD",
          price,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price,
            priceCurrency: "USD",
            unitCode: "MON",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
          availability: "https://schema.org/InStock",
        };
      }),
    },
  };
}

/** Preguntas frecuentes (sin las que tienen datos pendientes) */
export function faqPage(faq: Messages["faq"]) {
  const items = faq.items.filter((q) => !pending(q.pregunta + q.respuesta));
  return {
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.pregunta,
      acceptedAnswer: { "@type": "Answer", text: q.respuesta },
    })),
  };
}

/** Migas de pan: [nombre, ruta interna] desde el inicio */
export function breadcrumbs(locale: Locale, trail: [string, string][]) {
  const home = locale === "es" ? "Inicio" : "Home";
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[home, "/"] as [string, string], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: plain(name),
      item: abs(locale, path),
    })),
  };
}

/** Servicio genérico (servicios secundarios e industrias) */
export function service(locale: Locale, o: { name: string; description: string; path: string; serviceType: string; price?: string }) {
  const price = o.price && !pending(o.price) ? o.price.replace(/[^\d]/g, "") : undefined;
  return {
    "@type": "Service",
    name: plain(o.name),
    serviceType: o.serviceType,
    description: o.description,
    url: abs(locale, o.path),
    provider: { "@id": ORG_ID },
    areaServed: US,
    availableLanguage: LANGS,
    ...(price ? { offers: { "@type": "Offer", priceCurrency: "USD", price, url: abs(locale, o.path) } } : {}),
  };
}

/** Une varios nodos en un solo @graph */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
