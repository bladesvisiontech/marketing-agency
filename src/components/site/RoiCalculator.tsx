"use client";

// Calculadora de retorno: llamadas perdidas × semanas × % que compra × valor del cliente.
// El primer cambio del usuario se registra en GA4 (roi_calculated).

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import { T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";

const WEEKS = 4.33;

type Texts = {
  campos: { llamadas: string; valor: string; cierre: string };
  resultado: string;
  anual: string;
  costo: string;
  nota: string;
  cta: string;
  destino: string;
};

export default function RoiCalculator({ locale, t }: { locale: Locale; t: Texts }) {
  const [calls, setCalls] = useState(10);
  const [value, setValue] = useState(150);
  const [rate, setRate] = useState(30);
  const tracked = useRef(false);

  const monthly = Math.round(calls * WEEKS * (rate / 100) * value);
  const fmt = (n: number) =>
    new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  const onChange = (set: (n: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(Number(e.target.value));
    if (!tracked.current) {
      tracked.current = true;
      trackEvent("roi_calculated", { locale });
    }
  };

  const slider = (id: string, label: string, val: number, min: number, max: number, step: number, set: (n: number) => void, shown: string) => (
    <div className="border-t border-line py-6">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="t-small text-fg">{label}</label>
        <output htmlFor={id} className="t-title text-fg">{shown}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={onChange(set)}
        className="mt-4 w-full accent-[var(--accent)]"
      />
    </div>
  );

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-6" data-reveal>
        {slider("roi-calls", t.campos.llamadas, calls, 1, 100, 1, setCalls, String(calls))}
        {slider("roi-value", t.campos.valor, value, 20, 3000, 10, setValue, fmt(value))}
        {slider("roi-rate", t.campos.cierre, rate, 5, 90, 5, setRate, `${rate}%`)}
        <p className="t-micro border-t border-line pt-4 text-muted">{t.nota}</p>
      </div>
      <div className="flex flex-col justify-between rounded-[var(--r-lg)] bg-light p-8 text-ink md:col-span-5 md:col-start-8" data-reveal>
        <div>
          <p className="t-small text-dim">{t.resultado}</p>
          <p className="t-h1 mt-4 leading-none" aria-live="polite">{fmt(monthly)}</p>
          <p className="t-body mt-4 text-dim">{t.anual} {fmt(monthly * 12)}</p>
        </div>
        <div className="mt-10">
          <p className="t-title"><T>{t.costo}</T></p>
          <div className="mt-6">
            <Btn href={t.destino} variant="dark">{t.cta}</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
