"use client";

// Acordeón de preguntas: una abierta a la vez, alto animado con grid-rows.
import { useState } from "react";
import { Plus } from "@/components/site/Icons";
import { T } from "@/components/site/Text";

export default function Accordion({ items }: { items: { pregunta: string; respuesta: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={`t-title transition-colors duration-300 ${isOpen ? "text-fg-strong" : "text-fg group-hover:text-fg-strong"}`}>{it.pregunta}</span>
                <span className={`icon-btn shrink-0 transition-transform duration-500 ease-[var(--ease)] ${isOpen ? "rotate-45 bg-light text-ink" : ""}`}>
                  <Plus />
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              role="region"
              aria-labelledby={`faq-q-${i}`}
              className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="t-body max-w-[52ch] pb-7 text-muted"><T>{it.respuesta}</T></p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
