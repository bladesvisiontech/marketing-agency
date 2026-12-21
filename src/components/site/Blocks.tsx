// Bloques de página reutilizables (ver DESIGN.md → Bloques). Todos reciben el copy ya
// resuelto desde los mensajes; ninguno trae texto propio.

import Link from "next/link";
import type { ReactNode } from "react";
import { Split, T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";
import HeroActions from "@/components/site/HeroActions";
import Counter from "@/components/site/Counter";
import { ArrowUpRight } from "@/components/site/Icons";

/** Hero a pantalla completa: titular gigante arriba, texto y acciones abajo. */
export function PageHero({
  eyebrow,
  h1,
  sub,
  primary,
  secondary,
  aside,
  qrLabel,
  downLabel,
  note,
  size = "display",
  insert,
}: {
  eyebrow?: string;
  h1: string;
  insert?: { after: number; node: ReactNode };
  sub?: string;
  primary?: { texto: string; href: string };
  secondary?: { texto: string; href: string };
  aside?: ReactNode;
  qrLabel: string;
  downLabel: string;
  note?: string;
  size?: "display" | "h1";
}) {
  return (
    <section className="relative flex flex-col px-[var(--gutter)] pb-[var(--section-y)] pt-[calc(var(--gutter)+8px)]">
      <Split as="h1" text={h1} insert={insert} className={`mt-12 md:mt-0 ${size === "display" ? "t-display max-w-[17ch]" : "t-h1 max-w-[16ch]"} pr-16 text-fg md:pr-[12vw]`} />
      <div className="mt-[var(--head-gap)] flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[440px]" data-reveal>
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          {sub && (
            <p className="t-body text-fg">
              <T>{sub}</T>
            </p>
          )}
          <div className="mt-6">
            <HeroActions qrLabel={qrLabel} downLabel={downLabel}>
              {primary && <Btn href={primary.href} variant="light">{primary.texto}</Btn>}
              {secondary && <Btn href={secondary.href} variant="dark">{secondary.texto}</Btn>}
            </HeroActions>
          </div>
          {note && (
            <p className="t-micro mt-3 text-muted">
              <T>{note}</T>
            </p>
          )}
        </div>
        {aside && <div data-reveal data-delay="0.15">{aside}</div>}
      </div>
    </section>
  );
}

/** Sección estándar con espacio vertical generoso */
export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`relative px-[var(--gutter)] py-[var(--section-y)] ${className}`}>
      {children}
    </section>
  );
}

/** Encabezado de sección: eyebrow entre paréntesis + titular grande + texto a la derecha */
export function SectionHead({
  eyebrow,
  h2,
  text,
  size = "h2",
  className = "",
}: {
  eyebrow?: string;
  h2: string;
  text?: string;
  size?: "display" | "h2" | "h3";
  className?: string;
}) {
  const cls = size === "display" ? "t-display max-w-[12ch]" : size === "h3" ? "t-h3 max-w-[18ch]" : "t-h2 max-w-[16ch]";
  return (
    <div className={`mb-[var(--head-gap)] grid gap-6 md:grid-cols-12 md:items-end ${className}`}>
      <div className="md:col-span-8">
        {eyebrow && <p className="eyebrow mb-5" data-reveal>{eyebrow}</p>}
        <Split as="h2" text={h2} className={`${cls} text-fg`} />
      </div>
      {text && (
        <p className="t-small max-w-[34ch] text-fg md:col-span-3 md:col-start-10" data-reveal>
          <T>{text}</T>
        </p>
      )}
    </div>
  );
}

/** Fila de cifras que ruedan */
export function Stats({ items, h2 }: { items: { valor: string; etiqueta: string }[]; h2?: string }) {
  return (
    <div>
      {h2 && <Split as="h2" text={h2} className="t-h2 mb-[var(--head-gap)] text-fg" />}
      <div className="rule" />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 pt-8 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.etiqueta} data-reveal>
            <dt className="sr-only"><T>{it.etiqueta}</T></dt>
            <dd>
              <Counter value={it.valor} className="t-h2 text-fg" />
              <p className="t-small mt-4 max-w-[24ch] text-muted"><T>{it.etiqueta}</T></p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Pasos en fila con número grande y línea */
export function Steps({ pasos }: { pasos: { numero: number; titulo: string; texto: string }[] }) {
  return (
    <ol className={`grid gap-[10px] sm:grid-cols-2 ${pasos.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
      {pasos.map((p, i) => (
        <li key={p.numero} className="card flex min-h-[260px] flex-col justify-between p-6" data-reveal data-delay={String(i * 0.06)}>
          <span className="t-h2 leading-none text-dim">{String(p.numero).padStart(2, "0")}</span>
          <div>
            <h3 className="t-title text-fg">{p.titulo}</h3>
            <p className="t-small mt-2 text-muted"><T>{p.texto}</T></p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Rejilla de tarjetas título + texto (beneficios, compromisos, valores…) */
export function FeatureGrid({
  items,
  cols = 3,
  variant = "dark",
}: {
  items: { titulo: string; texto: string; href?: string }[];
  cols?: 2 | 3 | 4;
  variant?: "dark" | "lines";
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  if (variant === "lines") {
    return (
      <ul className={`grid gap-x-6 ${grid}`}>
        {items.map((it, i) => (
          <li key={it.titulo} className="border-t border-line pb-10 pt-6" data-reveal data-delay={String((i % cols) * 0.06)}>
            <h3 className="t-title text-fg">{it.titulo}</h3>
            <p className="t-small mt-3 max-w-[36ch] text-muted"><T>{it.texto}</T></p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={`grid gap-[10px] ${grid}`}>
      {items.map((it, i) => {
        const inner = (
          <>
            <h3 className="t-title text-fg">{it.titulo}</h3>
            <p className="t-small mt-3 text-muted"><T>{it.texto}</T></p>
            {it.href && (
              <span className="icon-btn mt-6 bg-bg">
                <ArrowUpRight />
              </span>
            )}
          </>
        );
        return (
          <li key={it.titulo} className="card p-7" data-reveal data-delay={String((i % cols) * 0.06)}>
            {it.href ? (
              <Link href={it.href} className="block">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Lista grande numerada (fila por ítem, con enlace opcional) */
export function ListRows({ items }: { items: { titulo: string; texto: string; href?: string }[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((it, i) => {
        const row = (
          <div className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-6">
            <span className="t-micro text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="t-h3 text-fg transition-colors duration-300 group-hover:text-fg-strong md:col-span-6">{it.titulo}</h3>
            <p className="t-small max-w-[40ch] text-muted md:col-span-4">
              <T>{it.texto}</T>
            </p>
            {it.href && (
              <span className="icon-btn justify-self-start transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45 md:col-span-1 md:justify-self-end">
                <ArrowUpRight />
              </span>
            )}
          </div>
        );
        return (
          <li key={it.titulo} className="border-b border-line" data-reveal>
            {it.href ? (
              <Link href={it.href} className="group block">
                {row}
              </Link>
            ) : (
              row
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Cierre de página: titular grande centrado + CTA */
export function Closing({ h2, cta, href, text }: { h2: string; cta: string; href: string; text?: string }) {
  return (
    <Section className="text-center">
      <Split as="h2" text={h2} className="t-h1 mx-auto max-w-[16ch] text-fg" />
      {text && <p className="t-sub mx-auto mt-8 max-w-[38ch] text-muted" data-reveal><T>{text}</T></p>}
      <div className="mt-10 flex justify-center" data-reveal>
        <Btn href={href} variant="primary">{cta}</Btn>
      </div>
    </Section>
  );
}

/** Statement: titular grande y párrafo, alineado a la izquierda (el "Kill Harmful Distractions") */
export function Statement({ eyebrow, h2, text, children }: { eyebrow?: string; h2: string; text?: string; children?: ReactNode }) {
  return (
    <Section className="flex flex-col justify-center">
      {eyebrow && <p className="eyebrow mb-6" data-reveal>{eyebrow}</p>}
      <Split as="h2" text={h2} className="t-display max-w-[14ch] text-fg" />
      {text && (
        <p className="t-body mt-10 max-w-[46ch] text-fg" data-reveal>
          <T>{text}</T>
        </p>
      )}
      {children}
    </Section>
  );
}
