// Escenas de "Qué hace": una mini interfaz por capacidad, animada al activarse
// (las piezas .sc entran en cascada cuando la escena pasa a data-active="true").
// Decorativas: el copy vive en voice.escenas.

import type { CSSProperties, ReactNode } from "react";
import { LogoMark } from "@/components/site/Logo";
import type { Messages } from "@/lib/i18n";

type S = Messages["voice"]["escenas"];

const BG = [
  "radial-gradient(120% 100% at 80% 0%, #5b3fd0 0%, #241a5c 50%, #101024 100%)",
  "radial-gradient(120% 100% at 80% 0%, #2f63f0 0%, #16307e 50%, #0a1030 100%)",
  "radial-gradient(120% 100% at 80% 0%, #6a4bd8 0%, #2b2266 50%, #0f0c24 100%)",
  "radial-gradient(120% 100% at 80% 0%, #3a56d8 0%, #1d2a66 50%, #0b1020 100%)",
  "radial-gradient(120% 100% at 80% 0%, #7b2ff0 0%, #33166b 50%, #120a24 100%)",
  "radial-gradient(120% 100% at 80% 0%, #2f63f0 0%, #2a1f66 55%, #0f0c24 100%)",
  "radial-gradient(120% 100% at 80% 0%, #3d7a2a 0%, #1d3a3a 50%, #0b1418 100%)",
  "radial-gradient(120% 100% at 80% 0%, #9b27f9 0%, #3a1f7a 45%, #0f1030 100%)",
];

/** Pieza que entra en cascada */
function Sc({ i, className = "", children, style }: { i: number; className?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`sc ${className}`} style={{ ...style, ["--i" as string]: i }}>
      {children}
    </div>
  );
}

const card = "rounded-[16px] border border-white/10 bg-[#0d0f14]/75 backdrop-blur-md";
const Check = () => (
  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-ink">
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
);
const Avatar = ({ className = "" }: { className?: string }) => (
  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ${className}`}><LogoMark className="h-5 w-5" /></span>
);

function Contesta({ s }: { s: S["contesta"] }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <Sc i={0} className="flex items-center gap-3">
        <span className="relative grid h-14 w-14 place-items-center">
          <span className="scene-ping absolute inset-0 rounded-full bg-accent/30" />
          <Avatar className="relative h-12 w-12" />
        </span>
        <span className="t-h3 text-white">{s.hora}</span>
      </Sc>
      <div className="space-y-2">
        {s.llamadas.map((l, i) => (
          <Sc key={i} i={i + 1} className={`${card} flex items-center gap-3 px-4 py-3`}>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
            </span>
            <span className="t-small flex-1 text-white">{l.replace(/ (\d+) s$/, "\u00a0$1\u00a0s")}</span>
            <Check />
          </Sc>
        ))}
      </div>
      <Sc i={4} className="t-micro self-start rounded-full bg-accent px-3 py-1.5 text-ink">{s.estado}</Sc>
    </div>
  );
}

function Agenda({ s }: { s: S["agenda"] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <Sc i={0} className="t-title text-white">{s.mes}</Sc>
      <Sc i={1} className={`${card} grid grid-cols-5 gap-2 p-3`}>
        {s.dias.map((d, i) => (
          <div key={i} className="space-y-2">
            <p className="t-micro text-center text-white/60">{d}</p>
            {[0, 1, 2, 3].map((r) => {
              const hit = i === 3 && r === 1;
              const busy = (i + r) % 3 === 0 && !hit;
              return (
                <div
                  key={r}
                  className={`h-9 rounded-[8px] ${hit ? "scene-pop bg-accent" : busy ? "bg-white/25" : "bg-white/[0.06]"}`}
                />
              );
            })}
          </div>
        ))}
      </Sc>
      <Sc i={2} className="flex items-center gap-3 self-start rounded-full bg-white px-4 py-2 text-ink">
        <Check />
        <span className="t-small font-medium">{s.cita}</span>
      </Sc>
      <Sc i={3} className="t-micro text-white/70">{s.nota}</Sc>
    </div>
  );
}

function Pedido({ s }: { s: S["pedido"] }) {
  return (
    <div className="flex h-full items-center justify-center">
      <Sc i={0} className="w-full max-w-[340px] rounded-[18px] bg-white p-5 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between">
          <p className="t-title">{s.titulo}</p>
          <LogoMark className="h-6 w-6" />
        </div>
        <div className="mt-4 border-t border-dashed border-ink/20">
          {s.lineas.map(([a, b], i) => (
            <Sc key={i} i={i + 1} className="t-small flex justify-between py-2.5">
              <span className={b ? "" : "italic text-dim"}>{a}</span>
              <span>{b}</span>
            </Sc>
          ))}
        </div>
        <Sc i={4} className="t-title flex justify-between border-t border-dashed border-ink/20 pt-3">
          <span>{s.total[0]}</span>
          <span>{s.total[1]}</span>
        </Sc>
        <Sc i={5} className="t-micro mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          {s.estado}
        </Sc>
      </Sc>
    </div>
  );
}

function Prospecto({ s }: { s: S["prospecto"] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <Sc i={0} className="t-micro text-white/70">{s.titulo}</Sc>
      <Sc i={1} className={`${card} flex items-center gap-3 p-4`}>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#1b4fd8] to-[#9b27f9] t-title text-white">L</span>
        <span className="t-title text-white">{s.nombre}</span>
      </Sc>
      {s.campos.map((c, i) => (
        <Sc key={i} i={i + 2} className={`${card} flex items-center gap-3 px-4 py-3`}>
          <Check />
          <span className="t-small text-white">{c}</span>
        </Sc>
      ))}
      <Sc i={5} className="t-small mt-2 self-start rounded-full bg-accent px-4 py-2 font-medium text-ink">{s.estado}</Sc>
    </div>
  );
}

function Transfiere({ s }: { s: S["transfiere"] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <div className="flex items-center justify-between gap-2">
        <Sc i={0} className="flex flex-col items-center gap-2">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 t-title text-white">J</span>
          <span className="t-micro text-white/70">{s.cliente}</span>
        </Sc>
        <Sc i={1} className="scene-flow h-[2px] flex-1 rounded-full" />
        <Sc i={2} className="flex flex-col items-center gap-2">
          <Avatar className="h-14 w-14" />
          <span className="t-micro text-white/70">{s.agente}</span>
        </Sc>
        <Sc i={3} className="scene-flow h-[2px] flex-1 rounded-full" />
        <Sc i={4} className="flex flex-col items-center gap-2">
          <span className="relative grid h-14 w-14 place-items-center">
            <span className="scene-ping absolute inset-0 rounded-full bg-accent/40" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-accent t-title text-ink">C</span>
          </span>
          <span className="t-micro text-white/70">Carlos</span>
        </Sc>
      </div>
      <Sc i={5} className="flex items-center gap-3 self-center rounded-full bg-[#ff5a4e] px-4 py-2 text-white">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        <span className="t-small font-medium">{s.alerta}</span>
      </Sc>
      <Sc i={6} className="t-small self-center text-white/80">{s.destino}</Sc>
    </div>
  );
}

function Recuerda({ s }: { s: S["recuerda"] }) {
  return (
    <div className="flex h-full items-center justify-center">
      <Sc i={0} className="w-full max-w-[320px] rounded-[30px] border border-white/15 bg-[#0d0f14] p-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Avatar className="h-8 w-8" />
          <span className="t-small text-white">Inmotion</span>
          <span className="t-micro ml-auto text-white/50">SMS</span>
        </div>
        <div className="space-y-2 pt-4">
          <Sc i={1} className="t-small mr-8 rounded-[16px] rounded-bl-[6px] bg-white/10 px-3 py-2.5 text-white">{s.msj}</Sc>
          <Sc i={2} className="t-small ml-auto w-fit rounded-[16px] rounded-br-[6px] bg-accent px-4 py-2 font-medium text-ink">{s.resp}</Sc>
          <Sc i={3} className="t-small mr-8 flex items-center gap-2 rounded-[16px] rounded-bl-[6px] bg-white/10 px-3 py-2.5 text-white">
            <Check />
            {s.ok}
          </Sc>
        </div>
      </Sc>
    </div>
  );
}

function Resumen({ s }: { s: S["resumen"] }) {
  return (
    <div className="flex h-full items-center justify-center">
      <Sc i={0} className="w-full max-w-[360px] overflow-hidden rounded-[20px] bg-[#0b141a] text-white">
        <div className="flex items-center gap-2 bg-[#1f2c33] px-4 py-3">
          <Avatar className="h-8 w-8" />
          <span className="t-small">Inmotion Voice</span>
          <span className="t-micro ml-auto rounded-full bg-[#25d366] px-2 py-0.5 text-ink">{s.app}</span>
        </div>
        <div className="p-4">
          <Sc i={1} className="rounded-[14px] rounded-tl-[4px] bg-[#1f2c33] p-4">
            <p className="t-small font-medium">{s.titulo}</p>
            <dl className="mt-3 space-y-2">
              {s.filas.map(([k, v], i) => (
                <Sc key={k} i={i + 2} className="t-small grid grid-cols-[96px_1fr] gap-2">
                  <dt className="text-white/50">{k}</dt>
                  <dd>{v}</dd>
                </Sc>
              ))}
            </dl>
            <Sc i={6} className="mt-4 flex h-6 items-center gap-[3px]">
              {Array.from({ length: 34 }, (_, i) => (
                <span key={i} className="scene-bar w-[3px] rounded-full bg-[#25d366]" style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * 90}ms` }} />
              ))}
            </Sc>
          </Sc>
        </div>
      </Sc>
    </div>
  );
}

function Idiomas({ s }: { s: S["idiomas"] }) {
  const bubble = (txt: string, lang: string, agent: boolean, i: number) => (
    <Sc i={i} className={`flex items-end gap-2 ${agent ? "" : "flex-row-reverse"}`}>
      {agent && <Avatar className="h-8 w-8" />}
      <span className={`t-small max-w-[78%] rounded-[16px] px-3 py-2.5 ${agent ? "rounded-bl-[6px] bg-white text-ink" : "rounded-br-[6px] bg-white/10 text-white"}`}>
        <span className={`t-micro mr-2 rounded px-1.5 py-0.5 ${agent ? "bg-ink/10" : "bg-white/15"}`}>{lang}</span>
        {txt}
      </span>
    </Sc>
  );
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {bubble(s.es, "ES", false, 0)}
      {bubble(s.resp_es, "ES", true, 1)}
      <Sc i={2} className="flex items-center gap-3 self-center">
        <span className="h-px w-10 bg-white/30" />
        <span className="t-micro rounded-full bg-accent px-3 py-1 text-ink">ES ⇄ EN · {s.cambio}</span>
        <span className="h-px w-10 bg-white/30" />
      </Sc>
      {bubble(s.en, "EN", false, 3)}
      {bubble(s.resp_en, "EN", true, 4)}
    </div>
  );
}

/** Escena n (mismo orden que voice.capacidades.items) */
export function VoiceScene({ n, s }: { n: number; s: S }) {
  const body = [
    <Contesta key="0" s={s.contesta} />,
    <Agenda key="1" s={s.agenda} />,
    <Pedido key="2" s={s.pedido} />,
    <Prospecto key="3" s={s.prospecto} />,
    <Transfiere key="4" s={s.transfiere} />,
    <Recuerda key="5" s={s.recuerda} />,
    <Resumen key="6" s={s.resumen} />,
    <Idiomas key="7" s={s.idiomas} />,
  ][n];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[var(--r-lg)] p-6 md:p-10" style={{ background: BG[n % BG.length] }} aria-hidden="true">
      {body}
    </div>
  );
}
