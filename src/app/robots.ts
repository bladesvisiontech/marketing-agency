import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Buscadores y asistentes de IA que citan fuentes (GEO): se permiten de forma explícita.
// Nota: Cloudflare antepone su propio bloque que bloquea crawlers de *entrenamiento*.
const AI_SEARCH = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "Bingbot", "Googlebot", "DuckAssistBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_SEARCH, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
