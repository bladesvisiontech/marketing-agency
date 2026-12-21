"use client";

// Titular con una miniatura en línea que, al hacer scroll, crece hasta ocupar la pantalla
// mientras el titular se desenfoca (el "On Your Wrist" de la referencia).
// La sección queda fija (sticky) durante la animación.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { T } from "@/components/site/Text";

gsap.registerPlugin(ScrollTrigger);

export default function ExpandMedia({
  before,
  after,
  thumb,
  children,
  eyebrow,
  id,
}: {
  /** Palabras antes de la miniatura */
  before: string;
  /** Palabras después */
  after: string;
  thumb: ReactNode;
  /** Contenido de la tarjeta ya abierta */
  children: ReactNode;
  eyebrow?: string;
  /** Ancla: los enlaces a #id bajan hasta la tarjeta ya abierta */
  id?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const slot = slotRef.current;
    const media = mediaRef.current;
    const head = headRef.current;
    if (!section || !slot || !media || !head) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const layout = (p: number) => {
      const stage = media.parentElement!.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 16;
      const from = { x: s.left - stage.left, y: s.top - stage.top, w: s.width, h: s.height, r: Math.min(s.height / 2.4, 24) };
      // Escritorio: barra superior fija (~80px). Móvil: píldora de navegación abajo (~70px).
      const desk = window.matchMedia("(min-width: 768px)").matches;
      const to = desk
        ? { x: g, y: 80, w: stage.width - g * 2, h: stage.height - 80 - g, r: 30 }
        : { x: g, y: g, w: stage.width - g * 2, h: stage.height - g * 2 - 70, r: 30 };
      const e = gsap.parseEase("power2.inOut")(p);
      const lerp = (a: number, b: number) => a + (b - a) * e;
      gsap.set(media, { x: lerp(from.x, to.x), y: lerp(from.y, to.y), width: lerp(from.w, to.w), height: lerp(from.h, to.h), borderRadius: lerp(from.r, to.r) });
      gsap.set(head, { filter: `blur(${e * 14}px)`, opacity: 1 - e * 0.85, scale: 1 - e * 0.04 });
      // Progreso disponible para el contenido (ej. el orbe crece con el scroll)
      media.style.setProperty("--p", e.toFixed(3));
      setDone(p > 0.98);
    };

    if (reduce) {
      layout(1);
      return;
    }
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=110%",
      scrub: true,
      onUpdate: (self) => layout(self.progress),
      onRefresh: (self) => layout(self.progress),
    });
    layout(0);
    return () => st.kill();
  }, []);

  return (
    <section ref={sectionRef} id={id} data-expand="1.1" className="relative h-[230vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={headRef} className="absolute inset-0 flex flex-col items-center justify-start px-[var(--gutter)] pt-[calc(var(--section-y)+56px)] text-center will-change-[filter] md:pt-[calc(var(--section-y)+80px)]">
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h2 className="t-display max-w-[13ch] text-fg">
            <T>{before}</T>{" "}
            <span ref={slotRef} className="inline-block h-[0.78em] w-[1.15em] translate-y-[0.08em] align-baseline" aria-hidden="true" />{" "}
            <T>{after}</T>
          </h2>
        </div>
        <div
          ref={mediaRef}
          className="absolute left-0 top-0 overflow-hidden will-change-transform"
          style={{ width: 0, height: 0 }}
        >
          {/* La miniatura se queda debajo; el contenido abierto aparece encima al llegar al final */}
          <div className="absolute inset-0">{thumb}</div>
          <div data-open={done} className={`absolute inset-0 transition-opacity duration-700 ${done ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
