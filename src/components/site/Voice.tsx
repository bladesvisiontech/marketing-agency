// Secciones de Inmotion Voice que se repiten entre el home, la página del producto,
// las industrias y los servicios. Todo el copy llega desde m.voice / los mensajes.

import { Section, SectionHead } from "@/components/site/Blocks";
import { Split, T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";
import RoiCalculator from "@/components/site/RoiCalculator";
import { href } from "@/lib/routes";
import { LogoMark } from "@/components/site/Logo";
import type { Locale, Messages } from "@/lib/i18n";

type V = Messages["voice"];

/** Tres planes: el destacado en claro */
export function Plans({ locale, planes, h2, id = "planes" }: { locale: Locale; planes: V["planes"]; h2?: string; id?: string }) {
  return (
    <Section id={id}>
      <SectionHead eyebrow={planes.eyebrow} h2={h2 ?? planes.h2} text={planes.sub} />
      <ul className="grid gap-[10px] md:grid-cols-3">
        {planes.items.map((p, i) => {
          const on = p.destacado;
          return (
            <li
              key={p.nombre}
              className={`flex min-h-[520px] flex-col justify-between rounded-[var(--r-lg)] p-8 ${on ? "bg-light text-ink" : "bg-surface text-fg"}`}
              data-reveal
              data-delay={String(i * 0.08)}
            >
              <div>
                <p className={`t-micro ${on ? "text-dim" : "text-muted"}`}>{p.etiqueta}</p>
                <h3 className="t-h3 mt-4">{p.nombre}</h3>
                <p className="mt-8 flex items-baseline gap-1">
                  <span className="t-h2 leading-none"><T>{p.precio}</T></span>
                  {p.periodo && <span className={`t-small ${on ? "text-dim" : "text-muted"}`}>{p.periodo}</span>}
                </p>
                <p className={`t-micro mt-2 ${on ? "text-dim" : "text-muted"}`}><T>{p.setup}</T></p>
                <ul className="mt-8 flex flex-col">
                  {p.incluye.map((x) => (
                    <li key={x} className={`t-small flex items-baseline gap-3 border-t py-3 ${on ? "border-ink/15" : "border-line"}`}>
                      <span className={`h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full ${on ? "bg-ink" : "bg-accent"}`} aria-hidden="true" />
                      <T>{x}</T>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10">
                <Btn href={href(locale, p.destino)} variant={on ? "dark" : "light"}>{p.cta}</Btn>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Recepcionista vs. Inmotion Voice */
export function CompareTable({ c }: { c: V["comparativa"] }) {
  return (
    <Section>
      <SectionHead eyebrow={c.eyebrow} h2={c.h2} />
      <div className="overflow-hidden rounded-[var(--r-lg)]" role="table" aria-label={c.h2}>
        <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-[2px]" role="row">
          {c.columnas.map((col, i) => (
            <div
              key={i}
              role="columnheader"
              className={`t-small px-4 py-4 md:px-6 ${i === 2 ? "bg-light text-ink" : i === 1 ? "bg-surface text-muted" : "bg-surface"}`}
            >
              {col}
            </div>
          ))}
        </div>
        {c.filas.map((f) => (
          <div key={f[0]} className="mt-[2px] grid grid-cols-[1.2fr_1fr_1fr] gap-[2px]" role="row" data-reveal>
            <div role="rowheader" className="t-small bg-surface px-4 py-5 text-muted md:px-6">{f[0]}</div>
            <div role="cell" className="t-body bg-surface px-4 py-5 text-muted md:px-6">{f[1]}</div>
            <div role="cell" className="t-body bg-surface-2 px-4 py-5 text-fg md:px-6"><T>{f[2]}</T></div>
          </div>
        ))}
      </div>
      <p className="t-micro mt-4 text-muted">{c.nota}</p>
    </Section>
  );
}

/** Calculadora de retorno con su encabezado */
export function Roi({ locale, roi }: { locale: Locale; roi: V["roi"] }) {
  return (
    <Section id="roi">
      <SectionHead eyebrow={roi.eyebrow} h2={roi.h2} text={roi.sub} />
      <RoiCalculator locale={locale} t={{ ...roi, destino: href(locale, roi.destino) }} />
    </Section>
  );
}

const Check = ({ dark = false }: { dark?: boolean }) => (
  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-ink text-accent" : "bg-accent text-ink"}`}>
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
);

/** CRM: el nuestro (incluido) o el que ya usa el cliente. Diferenciador clave. */
export function CrmSection({ crm, integ }: { crm: V["crm"]; integ: V["integraciones"] }) {
  const f = crm.ficha;
  const initials = f.nombre.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <Section id="crm">
      <SectionHead eyebrow={crm.eyebrow} h2={crm.h2} text={crm.sub} />
      <div className="grid gap-[10px] [&>*]:min-w-0 lg:grid-cols-12">
        {/* Inmotion CRM */}
        <article className="card overflow-hidden p-[6px] lg:col-span-7" data-reveal>
          <div
            className="relative overflow-hidden rounded-[calc(var(--r-lg)-6px)] p-5 md:p-8"
            style={{ background: "radial-gradient(120% 110% at 85% 0%, #5b3fd0 0%, #241a5c 45%, #0f0c24 100%)" }}
            aria-hidden="true"
          >
            <div className="hero-dots absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-[520px] rounded-[18px] border border-white/10 bg-[#0d0f14]/80 p-4 backdrop-blur-md md:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="t-micro inline-flex items-center gap-2 text-white/80"><LogoMark className="h-4 w-4" /> Inmotion CRM</span>
                <span className="t-micro inline-flex items-center gap-1.5 text-accent"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />{f.estado}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 py-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3a7bff] to-[#9b27f9] text-[14px] text-white">{initials}</span>
                <div className="min-w-0">
                  <p className="t-title text-white">{f.nombre}</p>
                  <p className="t-micro text-white/60">{f.fuente}</p>
                </div>
                <span className="t-micro ml-auto shrink-0 rounded-full bg-accent px-2.5 py-1 text-ink">{f.etiqueta}</span>
              </div>
              <ol className="relative flex flex-col gap-3 border-l border-white/15 pl-4">
                {f.eventos.map((e, i) => (
                  <li key={e} className="t-small relative text-white/85">
                    <span className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ${i === f.eventos.length - 1 ? "bg-accent" : "bg-white/60"}`} />
                    {e}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="p-5 md:p-7">
            <span className="t-micro rounded-full bg-accent px-2.5 py-1 text-ink">{crm.propio.chip}</span>
            <h3 className="t-h3 mt-4 text-fg">{crm.propio.titulo}</h3>
            <p className="t-body mt-3 max-w-[48ch] text-muted">{crm.propio.texto}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {crm.propio.items.map((x) => (
                <li key={x} className="t-small flex items-start gap-2.5 text-fg"><Check />{x}</li>
              ))}
            </ul>
          </div>
        </article>

        {/* Tu CRM */}
        <article className="card flex flex-col p-5 md:p-7 lg:col-span-5" data-reveal data-delay="0.08">
          <span className="t-micro self-start rounded-full bg-light px-2.5 py-1 text-ink">{crm.tuyo.chip}</span>
          <h3 className="t-h3 mt-4 text-fg">{crm.tuyo.titulo}</h3>
          <p className="t-body mt-3 text-muted">{crm.tuyo.texto}</p>

          {/* Voice ⇄ CRM */}
          <div className="my-8 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white"><LogoMark className="h-7 w-7" /></span>
            <span className="relative h-[2px] w-24 overflow-hidden rounded-full bg-white/10 md:w-32">
              <span className="scene-flow absolute inset-0" />
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-dashed border-white/30 text-fg">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>
            </span>
          </div>

          <ul className="flex flex-wrap gap-[6px]">
            {crm.tuyo.items.map((x, i) => (
              <li key={x} className={`t-small rounded-full px-4 py-2 ${i === crm.tuyo.items.length - 1 ? "border border-dashed border-white/25 text-fg" : "bg-bg text-fg"}`}>{x}</li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line pt-6 lg:mt-auto">
            <p className="t-micro mb-3 text-muted">{integ.h2}</p>
            <ul className="flex flex-wrap gap-[6px]">
              {integ.items.filter((x) => !crm.tuyo.items.includes(x) && !/CRM/.test(x)).map((x) => (
                <li key={x} className="t-micro rounded-full bg-surface-2 px-3 py-1.5 text-fg">{x}</li>
              ))}
            </ul>
            {integ.nota && <p className="t-micro mt-3 text-muted"><T>{integ.nota}</T></p>}
          </div>
        </article>
      </div>
    </Section>
  );
}

/** Un día de trabajo: hora a la izquierda, lo que pasó a la derecha */
export function DayTimeline({ dia }: { dia: Messages["inmotion-voice"]["dia"] }) {
  return (
    <Section>
      <SectionHead eyebrow={dia.eyebrow} h2={dia.h2} />
      <ol className="border-t border-line">
        {dia.items.map((it) => (
          <li key={it.hora} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-6" data-reveal>
            <span className="t-h3 text-dim md:col-span-3">{it.hora}</span>
            <h3 className="t-title text-fg md:col-span-3">{it.titulo}</h3>
            <p className="t-body max-w-[46ch] text-muted md:col-span-6">{it.texto}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Bloque de servicio: cómo ese servicio se potencia con Inmotion Voice */
export function VoiceBoost({ locale, data }: { locale: Locale; data: { eyebrow: string; h2: string; texto: string; cta: string; destino: string } }) {
  return (
    <Section>
      <div className="rounded-[var(--r-lg)] p-[var(--gutter)] md:p-14" style={{ background: "linear-gradient(140deg,#20184a 0%,#3a2a7a 45%,#1b4fd8 100%)" }}>
        <p className="eyebrow mb-6 text-fg-strong" data-reveal>{data.eyebrow}</p>
        <Split as="h2" text={data.h2} className="t-h2 max-w-[18ch] text-fg-strong" />
        <p className="t-sub mt-8 max-w-[40ch] text-fg-strong" data-reveal><T>{data.texto}</T></p>
        <div className="mt-10" data-reveal>
          <Btn href={href(locale, data.destino)} variant="light">{data.cta}</Btn>
        </div>
      </div>
    </Section>
  );
}
