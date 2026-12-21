import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isValidLocale } from "@/lib/i18n";
import { href, internalPath } from "@/lib/routes";

/** Rutas del sitio anterior → rutas nuevas (301). Sin idioma: se aplica a /en y /es. */
const LEGACY: Record<string, string> = {
  "/services/websites": "/soluciones/paginas-web",
  "/services/seo": "/soluciones/marketing-digital",
  "/services/audit": "/soluciones/marketing-digital",
  "/services/auditoria": "/soluciones/marketing-digital",
  "/services/ecommerce": "/soluciones/paginas-web",
  "/services/ai-receptionist": "/inmotion-voice",
  "/about": "/estudio",
  "/nosotros": "/estudio",
  "/demo-ia": "/inmotion-voice",
  "/inmotion-ai": "/inmotion-voice",
  // Soluciones anteriores (ES y EN) → servicios actuales
  "/soluciones/estrategia-digital": "/soluciones/desarrollo-a-la-medida",
  "/soluciones/software-a-la-medida": "/soluciones/desarrollo-a-la-medida",
  "/soluciones/apps-y-plataformas": "/soluciones/desarrollo-a-la-medida",
  "/soluciones/automatizacion": "/soluciones/desarrollo-a-la-medida",
  "/soluciones/presencia-digital": "/soluciones/paginas-web",
  "/soluciones/inteligencia-artificial": "/inmotion-voice",
  "/solutions/digital-strategy": "/soluciones/desarrollo-a-la-medida",
  "/solutions/custom-software": "/soluciones/desarrollo-a-la-medida",
  "/solutions/apps-and-platforms": "/soluciones/desarrollo-a-la-medida",
  "/solutions/automation": "/soluciones/desarrollo-a-la-medida",
  "/solutions/digital-presence": "/soluciones/paginas-web",
  "/solutions/artificial-intelligence": "/inmotion-voice",
};

/** ?industria= del demo anterior → slug de industria nuevo */
const LEGACY_INDUSTRY: Record<string, string> = {
  restaurante: "restaurantes",
  barberia: "barberias-y-salones",
  contador: "contadores",
  abogado: "abogados",
  hvac: "hvac-y-plomeria",
  dental: "clinicas-dentales",
  taller: "talleres",
  "bienes-raices": "bienes-raices",
};

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (/\.(svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff2?|mp3|m4a|wav|ogg|mp4|webm|txt|xml)$/.test(pathname)) {
    return NextResponse.next();
  }

  const [first, ...rest] = pathname.split("/").filter(Boolean);
  const hasLocale = first && isValidLocale(first);

  // Sin idioma: /contacto, /servicios/..., / → con idioma
  if (!hasLocale) {
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    const locale = cookieLocale && isValidLocale(cookieLocale) ? cookieLocale : defaultLocale;
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? `/${locale}` : href(locale, spanishPath(locale, pathname));
    return NextResponse.redirect(url);
  }

  const locale = first;
  const sub = "/" + rest.join("/");

  // Redirecciones 301 del sitio anterior
  if (sub === "/demo-ia" && searchParams.get("industria")) {
    const slug = LEGACY_INDUSTRY[searchParams.get("industria")!];
    if (slug) return NextResponse.redirect(new URL(href(locale, `/industrias/${slug}`), request.url), 301);
  }
  const legacy = LEGACY[sub] ?? LEGACY[sub.replace(/^\/servicios/, "/services")];
  if (legacy) return NextResponse.redirect(new URL(href(locale, legacy), request.url), 301);

  // La URL pública canónica de cada idioma; las demás variantes redirigen a ella
  const canonical = href(locale, sub === "/" ? "/" : spanishPath(locale, sub));
  if (canonical !== pathname) {
    return NextResponse.redirect(new URL(canonical + request.nextUrl.search, request.url), 301);
  }

  // /en/solutions/... se sirve desde las carpetas en español
  // La ruta pública viaja en x-pathname (la usa la página 404 para saber el idioma)
  const headers = new Headers(request.headers);
  headers.set("x-pathname", pathname);
  const internal = internalPath(pathname);
  if (internal) {
    const url = request.nextUrl.clone();
    url.pathname = internal;
    return NextResponse.rewrite(url, { request: { headers } });
  }
  return NextResponse.next({ request: { headers } });
}

/** Ruta sin idioma, en español, para cualquier variante (ES o EN) que llegue */
function spanishPath(locale: string, sub: string): string {
  const internal = internalPath(`/en${sub}`);
  return internal ? internal.replace(/^\/en/, "") : sub;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};

