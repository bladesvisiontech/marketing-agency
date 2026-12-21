// Tarjeta del hero: un caso de uso en video (clínica dental), en bucle y sin sonido.
// El botón baja a la demo de llamadas reales y la reproduce con todas las industrias.

import PlayDemoButton from "@/components/site/PlayDemoButton";

export type HeroVideoTexts = { chip: string; nombre: string; linea: string; cta: string };

export default function HeroVideo({ src, poster, t }: { src: string; poster: string; t: HeroVideoTexts }) {
  return (
    <div className="relative h-full min-h-[440px] w-full md:min-h-[520px] overflow-hidden rounded-[var(--r-lg)] bg-surface text-white">
      <video
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/20" aria-hidden="true" />


      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-[var(--gutter)] sm:flex-row sm:items-end sm:justify-between md:p-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 3C4.5 3 3 5 3 7.5c0 3 1.5 4.5 2 7 .5 3 1 6.5 2.5 6.5S9.5 17 12 17s3 4 4.5 4 2-3.5 2.5-6.5c.5-2.5 2-4 2-7C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="t-title text-white">{t.nombre}</p>
            <p className="t-small max-w-[34ch] text-white/75">{t.linea}</p>
          </div>
        </div>
        <div className="shrink-0 self-start sm:self-auto">
          <PlayDemoButton variant="light">{t.cta}</PlayDemoButton>
        </div>
      </div>
    </div>
  );
}
