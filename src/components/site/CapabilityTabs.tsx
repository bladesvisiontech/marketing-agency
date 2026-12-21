"use client";

// Lista numerada con línea de progreso: cada capacidad se abre por turnos (6 s) y la
// imagen de la derecha cambia con ella. Se puede elegir con clic. ("Time Modes" de la referencia.)

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "@/components/site/Icons";
import Visual, { type VisualKind } from "@/components/site/Visual";
import { T } from "@/components/site/Text";

const DURATION = 6000;

export default function CapabilityTabs({
  items,
}: {
  items: { numero: string; titulo: string; texto: string; href: string; visual: VisualKind; tone: "violet" | "blue" | "green" | "dark"; scene?: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [active, inView, items.length]);

  return (
    <div ref={ref} className="grid gap-8 md:grid-cols-12 md:gap-6">
      <ul className="md:col-span-5">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.numero}>
              <div className="relative h-px bg-line">
                <span
                  className="absolute inset-y-0 left-0 bg-fg"
                  style={{
                    width: on ? "100%" : "0%",
                    transition: on && inView ? `width ${DURATION}ms linear` : "none",
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={on}
                className="flex w-full items-baseline gap-4 py-5 text-left"
              >
                <span className="t-micro w-6 text-muted">{it.numero}</span>
                <span className={`t-title transition-colors duration-500 ${on ? "text-fg" : "text-dim hover:text-muted"}`}>{it.titulo}</span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="flex items-end justify-between gap-6 pb-6 pl-10">
                    <p className="t-small max-w-[42ch] text-muted"><T>{it.texto}</T></p>
                    <Link href={it.href} className="icon-btn shrink-0" aria-label={it.titulo} tabIndex={on ? 0 : -1}>
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="relative aspect-[4/5] sm:aspect-[4/3] md:col-span-6 md:col-start-7 md:aspect-auto md:min-h-[520px]">
        {items.map((it, i) => (
          <div
            key={it.numero}
            className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease)] ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"}`}
            aria-hidden={i !== active}
            data-active={i === active && inView}
          >
            {it.scene ?? <Visual kind={it.visual} tone={it.tone} className="h-full w-full" />}
          </div>
        ))}
      </div>
    </div>
  );
}
