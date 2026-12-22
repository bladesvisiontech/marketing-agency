"use client";

// Aviso de cookies. "Aceptar" lo cierra; "Configurar" permite apagar la analítica
// (Google Analytics respeta la opción: ver lib/analytics.ts).

import { useEffect, useState } from "react";

const KEY = "im-cookies";

export default function CookieBanner({ texts, moreHref }: { texts: { texto: string; aceptar: string; configurar: string; mas: { texto: string } }; moreHref: string }) {
  const [show, setShow] = useState(false);
  const [config, setConfig] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved) return;
    const t = setTimeout(() => setShow(true), 2600);
    return () => clearTimeout(t);
  }, []);

  const save = (value: "all" | "essential") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    if (value === "essential") window.dispatchEvent(new CustomEvent("analytics-off"));
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookies"
      className={`fixed bottom-[84px] left-[var(--gutter)] z-[55] w-[calc(100vw-2*var(--gutter))] max-w-[340px] rounded-[var(--r-md)] bg-surface p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-[transform,opacity,visibility] duration-700 ease-[var(--ease)] md:bottom-[40px] ${show ? "visible translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"}`}
    >
      <p className="t-small text-fg">
        {texts.texto}{" "}
        <a href={moreHref} className="text-muted underline underline-offset-4 hover:text-fg">{texts.mas.texto}</a>
      </p>
      {config && (
        <label className="t-small mt-3 flex items-center justify-between gap-3 text-muted">
          Analytics
          <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
        </label>
      )}
      <div className="mt-3 flex gap-[6px]">
        <button type="button" className="btn btn-light h-9 px-4" onClick={() => save(config && !analytics ? "essential" : "all")}>
          <span className="btn-label"><span>{texts.aceptar}</span><span aria-hidden="true">{texts.aceptar}</span></span>
        </button>
        {!config && (
          <button type="button" className="btn btn-ghost h-9 px-4" onClick={() => setConfig(true)}>
            <span className="btn-label"><span>{texts.configurar}</span><span aria-hidden="true">{texts.configurar}</span></span>
          </button>
        )}
      </div>
    </div>
  );
}
