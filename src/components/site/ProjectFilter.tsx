"use client";

// Filtros del índice de proyectos (píldoras) + rejilla.
import { useState } from "react";
import { ProjectCard } from "@/components/site/Cards";

export type ProjectItem = { slug?: string; nombre: string; linea: string; etiquetas: string[]; href?: string; filtros: string[] };

export default function ProjectFilter({ filtros, items, cta }: { filtros: string[]; items: ProjectItem[]; cta: string }) {
  const [active, setActive] = useState(filtros[0]);
  const shown = active === filtros[0] ? items : items.filter((p) => p.filtros.includes(active));
  return (
    <>
      <div className="no-scrollbar -mx-[var(--gutter)] mb-10 flex gap-[6px] overflow-x-auto px-[var(--gutter)]" role="group">
        {filtros.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === active}
            onClick={() => setActive(f)}
            className={`t-small h-10 shrink-0 rounded-full px-5 transition-colors duration-300 ${f === active ? "bg-light text-ink" : "bg-surface text-fg hover:text-fg-strong"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-[10px] gap-y-12 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.nombre}>
            <ProjectCard {...p} cta={cta} visual={p.etiquetas.includes("Inmotion Voice") ? "call" : "crm"} />
          </li>
        ))}
      </ul>
    </>
  );
}
