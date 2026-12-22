"use client";

// Formulario de contacto. Se preseleccionan la industria (?industria=<slug>) y el interés
// (?necesidad=<clave>, por defecto Inmotion Voice); ?plan= viaja como campo oculto.
// Envía a /api/contact (Resend) y registra el evento generate_lead en GA4.

import { useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";
import type { Locale, Messages } from "@/lib/i18n";
import { href } from "@/lib/routes";

type Form = Messages["contacto"]["formulario"];

const subscribe = () => () => {};
const readParams = () => window.location.search;

const field = "t-body h-[52px] w-full rounded-[14px] bg-surface px-4 text-fg placeholder:text-muted outline-none transition-shadow duration-300 focus:ring-1 focus:ring-line-strong";

export default function ContactForm({ locale, form, industrySlugs }: { locale: Locale; form: Form; industrySlugs: string[] }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const search = useSyncExternalStore(subscribe, readParams, () => "");
  const params = new URLSearchParams(search);
  const presetIndex = industrySlugs.indexOf(params.get("industria") ?? "");
  const c = form.campos;
  const needIndex = Math.max(0, c.necesidad.claves.indexOf(params.get("necesidad") ?? "voice"));
  const plan = params.get("plan") ?? "";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error();
      setState("ok");
      trackEvent("generate_lead", { form: "contact", necesidad: data.necesidad, industria: data.industria, plan: data.plan, locale });
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div role="status" className="flex min-h-[420px] items-end rounded-[var(--r-lg)] bg-light p-8 text-ink">
        <p className="t-h3 max-w-[16ch]">{form.exito}</p>
      </div>
    );
  }

  const label = (id: string, text: string, req?: boolean) => (
    <label htmlFor={`f-${id}`} className="t-micro mb-2 block text-muted">
      {text}
      {req && <span aria-hidden="true"> *</span>}
    </label>
  );

  return (
    <form onSubmit={submit} className="relative grid gap-4 sm:grid-cols-2" noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px opacity-0" />
      <div>
        {label("nombre", c.nombre.label, true)}
        <input id="f-nombre" name="nombre" required autoComplete="name" className={field} />
      </div>
      <div>
        {label("empresa", c.empresa.label, true)}
        <input id="f-empresa" name="empresa" required autoComplete="organization" className={field} />
      </div>
      <div>
        {label("email", c.email.label, true)}
        <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        {label("telefono", c.telefono.label)}
        <input id="f-telefono" name="telefono" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        {label("industria", c.industria.label)}
        <select id="f-industria" name="industria" key={presetIndex} defaultValue={presetIndex >= 0 ? c.industria.opciones[presetIndex] : ""} className={`${field} appearance-none`}>
          <option value="" disabled hidden />
          {c.industria.opciones.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        {label("necesidad", c.necesidad.label)}
        <select id="f-necesidad" name="necesidad" key={needIndex} defaultValue={c.necesidad.opciones[needIndex]} className={`${field} appearance-none`}>
          {c.necesidad.opciones.map((o) => <option key={o}>{o}</option>)}
        </select>
        {plan && <input type="hidden" name="plan" value={plan} />}
      </div>
      <div className="sm:col-span-2">
        {label("presupuesto", c.presupuesto.label)}
        <div className="flex flex-wrap gap-[6px]" role="radiogroup" aria-labelledby="f-presupuesto">
          <span id="f-presupuesto" className="sr-only">{c.presupuesto.label}</span>
          {c.presupuesto.opciones.map((o) => (
            <label key={o} className="t-small cursor-pointer rounded-full bg-surface px-4 py-2.5 text-fg transition-colors has-[:checked]:bg-light has-[:checked]:text-ink">
              <input type="radio" name="presupuesto" value={o} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
      </div>
      <div className="sm:col-span-2">
        {label("mensaje", c.mensaje.label, true)}
        <textarea id="f-mensaje" name="mensaje" required rows={5} className={`${field} h-auto resize-none py-3`} />
      </div>
      <label className="t-micro flex items-start gap-3 text-muted sm:col-span-2">
        <input type="checkbox" name="sms" value="si" className="mt-[2px] h-4 w-4 shrink-0 accent-[var(--accent)]" />
        <span>{form.sms}</span>
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-micro max-w-[44ch] text-muted">
          {form.legal.split("{privacidad}").map((part, i) =>
            i === 0 ? part : (
              <span key={i}>
                <a href={href(locale, form.legal_link.destino)} className="underline underline-offset-4 hover:text-fg">{form.legal_link.texto}</a>
                {part}
              </span>
            ),
          )}
        </p>
        <button type="submit" disabled={state === "sending"} className="btn btn-primary shrink-0 disabled:opacity-60">
          <span className="btn-label"><span>{form.boton}</span><span aria-hidden="true">{form.boton}</span></span>
        </button>
      </div>
      <p role="alert" className="t-small text-accent sm:col-span-2">
        {state === "error" &&
          form.error.split(/(\S+@\S+\.[a-z]+)/).map((part, i) =>
            i % 2 ? <a key={i} href={`mailto:${part}`} className="underline underline-offset-4">{part}</a> : part,
          )}
      </p>
    </form>
  );
}
