"use client";

// Reproductor de llamadas de Inmotion AI: pestañas por industria, idioma ES/EN, orbe que
// reacciona al audio, barra de posición y transcripción accesible con la frase activa resaltada.

import { useEffect, useMemo, useRef, useState } from "react";
import { VoicePoweredOrb } from "@/components/ui/voice-powered-orb";
import { Pause, Play } from "@/components/site/Icons";
import IndustryIcon from "@/components/site/IndustryIcon";
import { LogoMark } from "@/components/site/Logo";
import { trackEvent } from "@/lib/analytics";
import recordings from "@/lib/demo-recordings.json";
import type { Locale, Messages } from "@/lib/i18n";

type Line = { start: number; role: "agent" | "caller"; text: string };
type Recording = { src: string; duration: number; transcript: Line[] };
const RECORDINGS = recordings as Record<string, Recording>;

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Alturas de onda estables por grabación (decorativas, 0.18–1) */
function waveform(seed: string, n: number) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: n }, (_, i) => {
    h = (h * 1664525 + 1013904223) >>> 0;
    const env = 0.55 + 0.45 * Math.sin((i / n) * Math.PI * 3 + (seed.length % 5));
    return Math.max(0.18, Math.min(1, ((h % 1000) / 1000) * 0.7 * env + 0.25));
  });
}

export type DemoTab = { slug: string; label: string };

export default function AudioDemo({
  tabs,
  initial,
  locale,
  texts,
  ui,
  aside,
  compact = false,
  stage = false,
}: {
  tabs?: DemoTab[];
  initial: string;
  locale: Locale;
  texts: Messages["microcopy"]["reproductor"];
  ui: Messages["ui"];
  /** Contenido extra a la derecha (ej. "Lo que hizo el agente") */
  aside?: React.ReactNode;
  compact?: boolean;
  /** Dentro de la tarjeta que se expande: llena el alto y hace scroll interno si no cabe */
  stage?: boolean;
}) {
  const [slug, setSlug] = useState(initial);
  const [lang, setLang] = useState<Locale>(locale);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [showText, setShowText] = useState(false);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const rec = RECORDINGS[`${slug}-${lang}`];
  const duration = rec?.duration ?? 0;
  const active = useMemo(() => {
    if (!rec) return -1;
    let idx = -1;
    rec.transcript.forEach((l, i) => {
      if (l.start <= time) idx = i;
    });
    return idx;
  }, [rec, time]);

  // Cambiar de llamada: detener y volver al inicio (el <audio> carga la nueva fuente)
  function select(nextSlug: string, nextLang: Locale) {
    audioRef.current?.pause();
    setSlug(nextSlug);
    setLang(nextLang);
    setPlaying(false);
    setTime(0);
  }

  // Mantener visible la frase activa dentro de la transcripción
  useEffect(() => {
    if (!showText || active < 0) return;
    const li = listRef.current?.children[active] as HTMLElement | undefined;
    const box = listRef.current?.parentElement;
    if (li && box) box.scrollTo({ top: li.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [active, showText]);

  // Con pestañas, al terminar una llamada sigue con la siguiente industria (se oyen todas)
  const continueRef = useRef(false);
  function onEnded() {
    setPlaying(false);
    if (!tabs?.length) return;
    const i = tabs.findIndex((t) => t.slug === slug);
    if (i < 0 || i === tabs.length - 1) return;
    continueRef.current = true;
    select(tabs[i + 1].slug, lang);
  }
  useEffect(() => {
    if (!continueRef.current) return;
    continueRef.current = false;
    audioRef.current?.play().catch(() => setPlaying(false));
  }, [slug]);

  // El botón "Escúchalo en acción" del hero inicia la demo desde otra parte de la página
  const toggleRef = useRef<() => void>(() => {});
  useEffect(() => {
    toggleRef.current = () => {
      if (audioRef.current?.paused) void toggle();
    };
  });
  useEffect(() => {
    if (!tabs?.length) return;
    const start = () => toggleRef.current();
    window.addEventListener("play-demo", start);
    return () => window.removeEventListener("play-demo", start);
  }, [tabs?.length]);

  async function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (!ctxRef.current) {
      const ctx = new AudioContext();
      const src = ctx.createMediaElementSource(a);
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      src.connect(an);
      an.connect(ctx.destination);
      ctxRef.current = ctx;
      setAnalyser(an);
    }
    if (ctxRef.current.state === "suspended") await ctxRef.current.resume();
    if (a.paused) {
      if (a.currentTime === 0) trackEvent("demo_play", { industry: slug, lang });
      await a.play();
    } else a.pause();
  }

  if (!rec) return null;

  const tabIndex = tabs ? tabs.findIndex((t) => t.slug === slug) : -1;
  const current = tabs?.[tabIndex];
  const next = tabs && tabIndex >= 0 && tabIndex < tabs.length - 1 ? tabs[tabIndex + 1] : undefined;
  const caption = rec.transcript[Math.max(active, 0)];
  const progress = time / (duration || 1);
  const bars = waveform(`${slug}-${lang}`, compact ? 48 : 72);

  return (
    <div className={`grid gap-[10px] [&>*]:min-w-0 ${aside ? "lg:grid-cols-[1.4fr_1fr]" : ""} ${stage ? "h-full" : ""}`}>
      <div
        className={`relative bg-surface p-[var(--gutter)] ${stage ? "no-scrollbar flex h-full flex-col justify-center overflow-y-auto overflow-x-hidden md:px-8" : "overflow-hidden rounded-[var(--r-lg)] border border-white/[0.06]"}`}
        {...(stage ? { "data-lenis-prevent": true } : {})}
      >
        {/* Brillo de marca detrás del orbe */}
        <div
          className="pointer-events-none absolute -left-[10%] top-[15%] h-[80%] w-[60%] rounded-full opacity-50 blur-[90px] transition-colors duration-700"
          style={{ background: playing ? "radial-gradient(circle, #5b3fd0 0%, #1b4fd8 45%, transparent 70%)" : "radial-gradient(circle, #2b2266 0%, #16307e 45%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="hero-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        {tabs && (
          <div className="relative -mx-[var(--gutter)] mb-6 flex items-center gap-3 px-[var(--gutter)]">
            <div className="no-scrollbar flex min-w-0 flex-1 gap-[6px] overflow-x-auto -m-1 p-1" role="tablist" aria-label={texts.etiqueta}>
              {tabs.map((t) => {
                const on = t.slug === slug;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => select(t.slug, lang)}
                    className={`t-small inline-flex h-10 shrink-0 items-center gap-2 rounded-full pl-1.5 pr-4 transition-colors duration-300 ${on ? "bg-light text-ink" : "bg-bg/80 text-fg hover:bg-surface-2 hover:text-fg-strong"}`}
                  >
                    <span className={`grid h-7 w-7 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-ink text-accent" : "bg-surface-2 text-fg"}`}>
                      <IndustryIcon slug={t.slug} className="h-3.5 w-3.5" />
                    </span>
                    {t.label}
                    {on && playing && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />}
                  </button>
                );
              })}
            </div>
            <span className="t-micro hidden shrink-0 tabular-nums text-muted md:block">
              {String(tabIndex + 1).padStart(2, "0")} {texts.de} {String(tabs.length).padStart(2, "0")}
            </span>
          </div>
        )}

        <div className={`relative grid items-center gap-8 ${compact ? "" : "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10"}`}>
          {/* Orbe con anillos */}
          <div className={`relative mx-auto aspect-square w-full ${compact ? "max-w-[220px]" : stage ? "max-w-[150px] md:max-w-[min(380px,46vh)]" : "max-w-[240px] md:max-w-[380px]"}`} role="img" aria-label={texts.etiqueta}>
            <span className="demo-spin pointer-events-none absolute -inset-[4%] rounded-full border border-dashed border-white/15" aria-hidden="true" />
            <span className="pointer-events-none absolute -inset-[10%] rounded-full border border-white/[0.06]" aria-hidden="true" />
            {current && (
              <span className="pointer-events-none absolute left-1/2 top-1/2 z-10 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md" aria-hidden="true">
                <IndustryIcon slug={current.slug} className="h-6 w-6" />
              </span>
            )}
            <VoicePoweredOrb analyser={analyser} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="t-micro inline-flex items-center gap-2 rounded-full bg-bg/80 px-3 py-1 text-fg">
                <span className={`h-1.5 w-1.5 rounded-full ${playing ? "animate-pulse bg-accent" : "bg-muted"}`} />
                {texts.etiqueta}
              </span>
              <div className="flex rounded-full bg-bg/80 p-1" role="group" aria-label={ui.idioma}>
                {(["es", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={lang === l}
                    onClick={() => select(slug, l)}
                    className={`t-micro h-7 rounded-full px-3 transition-colors duration-300 ${lang === l ? "bg-light text-ink" : "text-fg"}`}
                  >
                    {texts[l]}
                  </button>
                ))}
              </div>
            </div>

            {current && <p className="t-h3 mt-6 text-fg-strong">{current.label}</p>}

            {/* Subtítulo en vivo: la frase que se está diciendo */}
            <div className="mt-4 min-h-[96px] rounded-[var(--r-md)] border border-white/[0.06] bg-bg/60 p-4 backdrop-blur-sm" aria-hidden="true">
              {caption && (
                <div key={`${slug}-${lang}-${active}`} className="demo-caption">
                  <span className={`t-micro mb-1 inline-flex items-center gap-1.5 ${caption.role === "agent" ? "text-accent" : "text-fg"}`}>
                    {caption.role === "agent" && <LogoMark className="h-3 w-3" />}
                    {caption.role === "agent" ? ui.agente : ui.cliente}
                  </span>
                  <p className={`t-body line-clamp-3 ${playing ? "text-fg-strong" : "text-muted"}`} lang={lang}>“{caption.text}”</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? texts.pause : texts.play}
                className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 ease-[var(--ease)] hover:scale-105 active:scale-95"
              >
                {!playing && <span className="scene-ping absolute inset-0 rounded-full bg-accent/60" aria-hidden="true" />}
                <span className="relative">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-[1px]" />}</span>
              </button>

              {/* Onda como barra de progreso (el range invisible encima la hace accesible) */}
              <div className="relative h-12 min-w-0 flex-1">
                <div className="absolute inset-0 flex items-center gap-[2px]" aria-hidden="true">
                  {bars.map((h, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-full transition-colors duration-200 ${i / bars.length <= progress && time > 0 ? "bg-accent" : "bg-white/15"}`}
                      style={{ height: `${h * 100}%` }}
                    />
                  ))}
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.1}
                  value={time}
                  aria-label={ui.posicion}
                  aria-valuetext={`${fmt(time)} / ${fmt(duration)}`}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (audioRef.current) audioRef.current.currentTime = v;
                    setTime(v);
                  }}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
              <span className="t-micro shrink-0 tabular-nums text-muted">
                {fmt(time)} / {fmt(duration)}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                aria-expanded={showText}
                aria-controls={`tx-${slug}`}
                onClick={() => setShowText((v) => !v)}
                className="link-u t-small text-fg"
              >
                {texts.transcripcion}
              </button>
              {next && (
                <button type="button" onClick={() => select(next.slug, lang)} className="t-micro inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
                  {texts.siguiente}:
                  <span className="inline-flex items-center gap-1.5 text-fg">
                    <IndustryIcon slug={next.slug} className="h-3.5 w-3.5" />
                    {next.label}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          id={`tx-${slug}`}
          className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease)] ${showText ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="relative mt-6 max-h-[320px] overflow-y-auto rounded-[var(--r-md)] bg-bg p-4" data-lenis-prevent>
              <ol ref={listRef} className="flex flex-col gap-3" lang={lang}>
                {rec.transcript.map((l, i) => (
                  <li key={i} className={`t-small transition-colors duration-300 ${i === active ? "text-fg-strong" : "text-muted"}`}>
                    <span className={`t-micro mr-2 ${l.role === "agent" ? "text-accent" : "text-fg"}`}>
                      {l.role === "agent" ? ui.agente : ui.cliente}
                    </span>
                    {l.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={rec.src}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        />
      </div>
      {aside}
    </div>
  );
}
