import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { INDUSTRY_SLUGS, LEGAL_SLUGS, PROJECT_SLUGS, SOLUTION_SLUGS } from "@/lib/routes";
import { abs } from "@/lib/seo";

/** Rutas internas (en español, sin idioma) con su prioridad */
const PAGES: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
  ["/", 1, "weekly"],
  ["/inmotion-voice", 0.95, "weekly"],
  ["/industrias", 0.8, "monthly"],
  ...INDUSTRY_SLUGS.map((s) => [`/industrias/${s}`, 0.8, "monthly"] as [string, number, "monthly"]),
  ...SOLUTION_SLUGS.map((s) => [`/soluciones/${s}`, 0.6, "monthly"] as [string, number, "monthly"]),
  ["/proyectos", 0.5, "monthly"],
  ...PROJECT_SLUGS.map((s) => [`/proyectos/${s}`, 0.4, "yearly"] as [string, number, "yearly"]),
  ["/metodo", 0.4, "yearly"],
  ["/estudio", 0.4, "yearly"],
  ["/contacto", 0.6, "yearly"],
  ...LEGAL_SLUGS.map((s) => [`/legal/${s}`, 0.2, "yearly"] as [string, number, "yearly"]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap(([path, priority, changeFrequency]) =>
    locales.map((locale) => ({
      url: abs(locale, path),
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages: { "en-US": abs("en", path), "es-US": abs("es", path), "x-default": abs("en", path) } },
    })),
  );
}
