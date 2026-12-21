// Qué maqueta (o foto, cuando exista en /public/images) acompaña a cada industria y solución.
import fs from "node:fs";
import path from "node:path";
import type { VisualKind } from "@/components/site/Visual";

type Tone = "violet" | "blue" | "green" | "dark";

export const INDUSTRY_VISUAL: Record<string, { kind: VisualKind; tone: Tone }> = {
  restaurantes: { kind: "app", tone: "violet" },
  "barberias-y-salones": { kind: "calendar", tone: "blue" },
  contadores: { kind: "crm", tone: "dark" },
  abogados: { kind: "chat", tone: "violet" },
  "hvac-y-plomeria": { kind: "flow", tone: "blue" },
  "clinicas-dentales": { kind: "calendar", tone: "green" },
  talleres: { kind: "dashboard", tone: "dark" },
  "bienes-raices": { kind: "web", tone: "violet" },
};

export const SOLUTION_VISUAL: Record<string, { kind: VisualKind; tone: Tone }> = {
  "paginas-web": { kind: "web", tone: "blue" },
  "desarrollo-a-la-medida": { kind: "crm", tone: "violet" },
  branding: { kind: "roadmap", tone: "violet" },
  "marketing-digital": { kind: "dashboard", tone: "green" },
};

/** Ruta pública de una foto si ya existe (ej. /images/industrias/restaurantes.jpg) */
export function imageIfExists(rel: string): string | undefined {
  for (const ext of [".avif", ".webp", ".jpg", ".png"]) {
    const file = path.join(process.cwd(), "public", rel + ext);
    if (fs.existsSync(file)) return rel + ext;
  }
  return undefined;
}

