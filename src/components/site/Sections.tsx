// Secciones completas que se repiten entre páginas (preguntas, medio con zoom).

import type { ReactNode } from "react";
import Accordion from "@/components/site/Accordion";
import Marquee from "@/components/site/Marquee";
import Visual, { type VisualKind } from "@/components/site/Visual";
import type { Messages } from "@/lib/i18n";

/** Marquesina gigante + acordeón de preguntas */
export function Faq({ faq }: { faq: Messages["faq"] }) {
  return (
    <section className="py-[var(--section-y)]">
      <Marquee text={faq.eyebrow.replace(/[()]/g, "").trim()} className="t-mega text-fg" />
      <div className="mt-[var(--head-gap)] grid gap-10 px-[var(--gutter)] md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[96px]">
            <p className="eyebrow mb-6">{faq.eyebrow}</p>
            <Visual kind="chat" tone="violet" className="aspect-[4/5] w-full max-w-[380px]" />
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}

/** Tarjeta grande que se acerca (zoom) al hacer scroll */
export function ZoomMedia({ kind, tone, src, children }: { kind: VisualKind; tone: "violet" | "blue" | "green" | "dark"; src?: string; children?: ReactNode }) {
  return (
    <div className="px-[var(--gutter)]">
      <div data-zoom className="relative origin-center">
        <Visual kind={kind} tone={tone} src={src} className="aspect-[4/5] w-full sm:aspect-[16/10] md:aspect-[16/8]" />
        {children}
      </div>
    </div>
  );
}
