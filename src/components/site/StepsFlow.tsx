"use client";

// "Cómo funciona": 4 pasos conectados por un riel con pulso de luz. Cada paso trae una
// mini escena (lo que aprendemos, cómo lo entrenamos, a qué se conecta, la primera llamada)
// que entra en cascada cuando la sección aparece en pantalla.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LogoMark } from "@/components/site/Logo";
import { T } from "@/components/site/Text";
import type { Messages } from "@/lib/i18n";

type Pasos = Messages["voice"]["pasos"];
type Vis = Pasos["vis"];

const BG = [
  "radial-gradient(120% 110% at 85% 0%, #2f63f0 0%, #16307e 45%, #0b1024 100%)",
  "radial-gradient(120% 110% at 85% 0%, #6a4bd8 0%, #2b2266 45%, #0f0c24 100%)",
  "radial-gradient(120% 110% at 85% 0%, #7b2ff0 0%, #33166b 45%, #120a24 100%)",
  "radial-gradient(120% 110% at 85% 0%, #4d8a1f 0%, #1d3a2a 45%, #0b1418 100%)",
];

const glass = "rounded-[12px] border border-white/10 bg-[#0d0f14]/70 backdrop-blur-md";

function Sc({ i, className = "", children, style }: { i: number; className?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`sc ${className}`} style={{ ...style, ["--i" as string]: i }}>
      {children}
    </div>
  );
}

const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const PHONE = "M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2";
const CAL = "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4";
const DB = "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3";

/** 1 · Conocemos tu negocio: fichas que se escriben solas */
function Learn({ v }: { v: Vis }) {
  const rows = [v.horario, v.servicio, v.pregunta];
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4">
      {rows.map((r, i) => (
        <Sc key={r} i={i} className={`${glass} flex items-center gap-2 px-3 py-2`}>
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === 2 ? "bg-accent" : "bg-white/50"}`} />
          <span className="step-type t-micro text-white/90" style={{ ["--i" as string]: i }}>{r}</span>
        </Sc>
      ))}
    </div>
  );
}

/** 2 · Entrenamos: tono, idiomas y reglas como controles */
function Train({ v }: { v: Vis }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4">
      <Sc i={0} className={`${glass} px-3 py-2`}>
        <div className="t-micro flex justify-between text-white/60">
          <span>{v.tono}</span>
          <span className="text-white/90">{v.tono_valor}</span>
        </div>
        <div className="mt-2 h-1 rounded-full bg-white/10">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#3a7bff] to-[#9b27f9]" />
        </div>
      </Sc>
      <Sc i={1} className={`${glass} flex items-center justify-between px-3 py-2`}>
        <span className="t-micro text-white/90">{v.idiomas}</span>
        <span className="relative h-4 w-7 rounded-full bg-accent">
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-ink" />
        </span>
      </Sc>
      <Sc i={2} className={`${glass} flex items-end gap-[3px] px-3 py-2`}>
        {[5, 9, 14, 8, 12, 16, 10, 6, 13, 9, 15, 7, 11, 5].map((h, i) => (
          <span key={i} className="scene-bar w-[3px] rounded-full bg-white/70" style={{ height: h, animationDelay: `${i * 70}ms` }} />
        ))}
        <span className="t-micro ml-auto text-white/60">{v.reglas}</span>
      </Sc>
    </div>
  );
}

/** 3 · Lo conectamos: el logo al centro con tu número, calendario y CRM */
function Connect({ v }: { v: Vis }) {
  const nodes = [
    { label: v.numero, d: PHONE, pos: "left-3 top-4" },
    { label: v.calendario, d: CAL, pos: "right-3 top-4" },
    { label: v.crm, d: DB, pos: "bottom-4 left-1/2 -translate-x-1/2" },
  ];
  return (
    <div className="relative h-full">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {["M50 50 L18 20", "M50 50 L82 20", "M50 50 L50 84"].map((d) => (
          <path key={d} d={d} stroke="#97c121" strokeWidth="0.8" strokeDasharray="3 3" fill="none" vectorEffect="non-scaling-stroke" className="hero-wave" style={{ animationDuration: "6s" }} />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="step-spin absolute -inset-3 rounded-full border border-dashed border-white/30" />
        <Sc i={0} className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_0_40px_rgba(155,39,249,0.6)]">
          <LogoMark className="h-6 w-6" />
        </Sc>
      </div>
      {nodes.map((n, i) => (
        <Sc key={n.label} i={i + 1} className={`absolute ${n.pos}`}>
          <span className={`${glass} t-micro flex items-center gap-1.5 px-2.5 py-1.5 text-white/90`}>
            <Ico d={n.d} />
            {n.label}
          </span>
        </Sc>
      ))}
    </div>
  );
}

/** 4 · Empieza a contestar: llamada entrante y cita agendada */
function Live({ v }: { v: Vis }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-4">
      <Sc i={0} className={`${glass} flex items-center gap-3 px-3 py-2.5`}>
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-ink">
          <span className="scene-ping absolute inset-0 rounded-full bg-accent" />
          <span className="relative"><Ico d={PHONE} /></span>
        </span>
        <span className="min-w-0">
          <span className="t-micro block text-white/60">{v.entrante}</span>
          <span className="t-small block text-white">+1 (713) •••-••42</span>
        </span>
        <span className="t-micro ml-auto inline-flex items-center gap-1 text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          {v.en_vivo}
        </span>
      </Sc>
      <Sc i={1} className="flex items-center gap-2 self-start rounded-full bg-white px-3 py-1.5 text-ink">
        <span className="scene-pop grid h-4 w-4 place-items-center rounded-full bg-accent">
          <svg width="8" height="8" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
        </span>
        <span className="t-micro">{v.resultado}</span>
      </Sc>
    </div>
  );
}

const SCENES = [Learn, Train, Connect, Live];

export function StepsFlow({ pasos }: { pasos: Pasos }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-active={on} className="relative">
      {/* Riel con pulso (escritorio) */}
      <div className="pointer-events-none absolute inset-x-[12.5%] top-[19px] hidden h-px lg:block" aria-hidden="true">
        <div className="step-rail absolute inset-0" />
        <div className="step-pulse absolute -inset-y-px inset-x-0" />
      </div>

      <ol className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
        {pasos.pasos.map((p, i) => {
          const Scene = SCENES[i % SCENES.length];
          const last = i === pasos.pasos.length - 1;
          return (
            <li key={p.numero} className="flex flex-col">
              <div className="mb-5 flex items-center gap-3 lg:justify-center">
                <span
                  className={`step-node relative z-10 grid h-10 w-10 place-items-center rounded-full text-[13px] tabular-nums ${last ? "bg-accent text-ink shadow-[0_0_0_6px_rgba(151,193,33,0.18)]" : "border border-line-strong bg-bg text-fg"}`}
                  style={{ ["--i" as string]: i, borderColor: last ? undefined : "var(--line-strong)" }}
                >
                  {String(p.numero).padStart(2, "0")}
                </span>
                <span className="t-micro text-muted lg:hidden">
                  {pasos.vis.paso} {p.numero}
                </span>
              </div>
              <article className="card flex flex-1 flex-col overflow-hidden p-[6px]">
                <div className="relative h-[190px] overflow-hidden rounded-[calc(var(--r-lg)-6px)]" style={{ background: BG[i % BG.length] }} aria-hidden="true">
                  <div className="hero-dots absolute inset-0 opacity-60" />
                  <Scene v={pasos.vis} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="t-title text-fg">{p.titulo}</h3>
                  <p className="t-small mt-2 text-muted"><T>{p.texto}</T></p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
