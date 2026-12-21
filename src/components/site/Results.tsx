// Resultados: lo que Inmotion Voice garantiza por diseño, un ejemplo de resumen semanal
// (marcado como ilustrativo) y un caso real. Los testimonios solo aparecen cuando son reales.

import Link from "next/link";
import { Section, SectionHead } from "@/components/site/Blocks";
import { T } from "@/components/site/Text";
import Counter from "@/components/site/Counter";
import DragCarousel from "@/components/site/DragCarousel";
import { TestimonialCard, PROJECT_MEDIA } from "@/components/site/Cards";
import { LogoMark } from "@/components/site/Logo";
import { ArrowUpRight } from "@/components/site/Icons";
import { href } from "@/lib/routes";
import type { Locale, Messages } from "@/lib/i18n";

type R = Messages["home"]["resultados"];

export default function Results({ locale, r, arrastrar }: { locale: Locale; r: R; arrastrar: string }) {
  const rep = r.reporte;
  const max = Math.max(...rep.barras);
  const testimonios = r.items.filter((t) => !/\[/.test(t.cita));

  return (
    <Section>
      <SectionHead eyebrow={r.eyebrow} h2={r.h2} />

      <div className="grid gap-[10px] lg:grid-cols-12">
        {/* Lo que cambia */}
        <dl className="grid grid-cols-2 gap-[10px] lg:col-span-5">
          {r.garantias.map((g, i) => (
            <div key={g.etiqueta} className="card flex min-h-[200px] flex-col justify-between p-6" data-reveal data-delay={String(i * 0.06)}>
              <dt className="sr-only">{g.etiqueta}</dt>
              <dd>
                <Counter value={g.valor} className="t-h2 leading-none text-fg" />
              </dd>
              <p className="t-small mt-6 text-muted">{g.etiqueta}</p>
            </div>
          ))}
        </dl>

        {/* Ejemplo de resumen semanal */}
        <div className="flex flex-col justify-between rounded-[var(--r-lg)] bg-light p-7 text-ink lg:col-span-7" data-reveal data-delay="0.1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="t-small text-dim">{rep.titulo}</p>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="t-h1 leading-none">{rep.total}</span>
                <span className="t-small text-dim">{rep.total_label}</span>
              </p>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-ink"><LogoMark className="h-6 w-6" /></span>
          </div>

          <div className="mt-8 flex h-[150px] items-end gap-2" aria-hidden="true">
            {rep.barras.map((b, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div
                  className={`w-full rounded-[10px] ${i === 3 ? "bg-accent" : "bg-ink/80"}`}
                  style={{ height: `${Math.round((b / max) * 100)}%` }}
                />
                <span className="t-micro text-dim">{rep.dias[i]}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {rep.filas.map((f) => (
              <div key={f.etiqueta} className="rounded-[14px] bg-ink/[0.06] p-3">
                <p className="t-title">{f.valor}</p>
                <p className="t-micro mt-1 text-dim">{f.etiqueta}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-ink p-3 text-white">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" />
            <p className="t-small flex-1">{rep.ultima}</p>
            <span className="t-micro shrink-0 text-white/60">{rep.hace}</span>
          </div>
          <p className="t-micro mt-3 text-dim">{rep.nota}</p>
        </div>

        {/* Caso real */}
        <Link
          href={href(locale, r.caso.destino)}
          className="group relative grid min-h-[300px] overflow-hidden rounded-[var(--r-lg)] bg-surface lg:col-span-12 lg:grid-cols-12"
          data-reveal
        >
          <div className="relative min-h-[220px] lg:col-span-5">
            <video src={PROJECT_MEDIA["blades-vision"]} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.04]" />
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 lg:col-span-7 lg:p-10">
            <p className="eyebrow">{r.caso.eyebrow}</p>
            <div>
              <p className="t-h3 text-fg">{r.caso.nombre}</p>
              <p className="t-sub mt-4 max-w-[40ch] text-fg"><T>{r.caso.linea}</T></p>
            </div>
            <span className="t-small inline-flex items-center gap-3 text-fg">
              {r.caso.cta}
              <span className="icon-btn transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45"><ArrowUpRight /></span>
            </span>
          </div>
        </Link>
      </div>

      {testimonios.length > 0 && (
        <div className="mt-[10vh] -mx-[var(--gutter)]">
          <DragCarousel label={arrastrar}>
            {testimonios.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </DragCarousel>
        </div>
      )}
    </Section>
  );
}
