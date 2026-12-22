// Rutas bilingües. Las carpetas de app/[locale] usan los segmentos en español;
// las rutas en inglés se reescriben a ellas en src/proxy.ts.
// En los mensajes, los destinos se escriben como la ruta en español sin idioma
// (ej. "/soluciones/paginas-web") y href() los traduce.

import type { Locale } from "@/lib/i18n";

/** Segmentos de primer nivel: español → inglés */
const SECTIONS: Record<string, string> = {
  soluciones: "solutions",
  "inmotion-voice": "inmotion-voice",
  industrias: "industries",
  proyectos: "projects",
  metodo: "method",
  estudio: "studio",
  contacto: "contact",
  legal: "legal",
};

/** Slugs de segundo nivel por sección: español → inglés */
const SLUGS: Record<string, Record<string, string>> = {
  soluciones: {
    "paginas-web": "websites",
    "desarrollo-a-la-medida": "custom-development",
    branding: "branding",
    "marketing-digital": "digital-marketing",
  },
  industrias: {
    restaurantes: "restaurants",
    "barberias-y-salones": "barbershops-and-salons",
    contadores: "accountants",
    abogados: "law-firms",
    "hvac-y-plomeria": "hvac-and-plumbing",
    "clinicas-dentales": "dental-clinics",
    talleres: "auto-repair",
    "bienes-raices": "real-estate",
  },
  legal: {
    privacidad: "privacy",
    terminos: "terms",
    "grabacion-de-llamadas": "call-recording",
    cookies: "cookies",
  },
};

const invert = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k]));
const SECTIONS_EN = invert(SECTIONS);
const SLUGS_EN = Object.fromEntries(Object.entries(SLUGS).map(([s, m]) => [s, invert(m)]));

export const SOLUTION_SLUGS = Object.keys(SLUGS.soluciones);
export const INDUSTRY_SLUGS = Object.keys(SLUGS.industrias);
export const LEGAL_SLUGS = Object.keys(SLUGS.legal);
export const PROJECT_SLUGS = ["blades-vision", "kkd-avenue"];

/**
 * Ruta pública para un destino de los mensajes. Acepta rutas internas en español
 * (con query o ancla), enlaces externos, tel:, mailto: y anclas.
 */
export function href(locale: Locale, destino: string): string {
  if (!destino.startsWith("/")) return destino;
  const [, path = "", rest = ""] = destino.match(/^([^?#]*)(.*)$/) ?? [];
  const [section, slug, ...more] = path.split("/").filter(Boolean);
  if (!section) return `/${locale}${rest}`;
  if (locale === "es") return `/es${path}${rest}`;
  const parts = [SECTIONS[section] ?? section];
  if (slug) parts.push(SLUGS[section]?.[slug] ?? slug);
  return `/en/${[...parts, ...more].join("/")}${rest}`;
}

/** Ruta pública en inglés → ruta interna (carpetas en español). null si no cambia. */
export function internalPath(pathname: string): string | null {
  const [locale, section, slug, ...more] = pathname.split("/").filter(Boolean);
  if (locale !== "en" || !section) return null;
  const esSection = SECTIONS_EN[section];
  if (!esSection) return null;
  const parts = [esSection];
  if (slug) parts.push(SLUGS_EN[esSection]?.[slug] ?? slug);
  const out = `/en/${[...parts, ...more].join("/")}`;
  return out === pathname ? null : out;
}

/** Ruta interna con segmentos en español → la misma página en el otro idioma */
export function switchLocale(pathname: string, to: Locale): string {
  const [, , ...segments] = pathname.split("/");
  const [section, slug, ...more] = segments.filter(Boolean);
  // La ruta puede venir ya en inglés (lo que ve el usuario): normalizarla a español
  const esSection = SECTIONS_EN[section] ?? section;
  const esSlug = slug ? (SLUGS_EN[esSection]?.[slug] ?? slug) : undefined;
  const internal = "/" + [esSection, esSlug, ...more].filter(Boolean).join("/");
  return href(to, esSection ? internal : "/");
}
