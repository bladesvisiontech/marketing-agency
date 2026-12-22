// Protección básica de las APIs públicas (formularios y chat).
// - Solo acepta peticiones desde el propio sitio (cabecera Origin).
// - Límite de envíos por IP (en memoria: es por instancia, frena ráfagas y bots simples).
// - Tamaño máximo del cuerpo.

const ALLOWED_HOSTS = new Set(["www.inmotionteam.com", "inmotionteam.com", "localhost:3000"]);

const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    // Vistas previas de Vercel del mismo proyecto
    return ALLOWED_HOSTS.has(host) || host === request.headers.get("host") || /^marketing-agency-[a-z0-9-]+\.vercel\.app$/.test(host);
  } catch {
    return false;
  }
}

function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return list.length > max;
}

/**
 * Valida origen, límite de envíos y tamaño. Devuelve el JSON del cuerpo,
 * o una Response de error que la ruta debe devolver tal cual.
 */
export async function guard(
  request: Request,
  { name, max, windowMs = 10 * 60 * 1000, maxBytes = 20_000 }: { name: string; max: number; windowMs?: number; maxBytes?: number },
): Promise<{ body: Record<string, unknown> } | { error: Response }> {
  if (!sameOrigin(request)) return { error: Response.json({ error: "Forbidden" }, { status: 403 }) };
  if (rateLimited(`${name}:${clientIp(request)}`, max, windowMs)) {
    return { error: Response.json({ error: "Too many requests" }, { status: 429 }) };
  }
  const text = await request.text();
  if (text.length > maxBytes) return { error: Response.json({ error: "Payload too large" }, { status: 413 }) };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("bad body");
    return { body };
  } catch {
    return { error: Response.json({ error: "Invalid JSON" }, { status: 400 }) };
  }
}

/** Texto recortado a un largo máximo; undefined si no es texto */
export const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);
