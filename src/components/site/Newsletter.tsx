"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/site/Icons";

export default function Newsletter({
  texto,
  placeholder,
  boton,
  exito,
  error,
  locale,
}: {
  texto: string;
  placeholder: string;
  boton: string;
  exito: string;
  error: string;
  locale: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get("email");
    const website = fd.get("website");
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale, website }),
      });
      setState(res.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="relative max-w-[420px]">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px opacity-0" />
      <p className="t-small text-fg">{texto}</p>
      <div className="mt-4 flex h-[48px] items-center rounded-full bg-surface pl-5 pr-1 focus-within:ring-1 focus-within:ring-line-strong">
        <label htmlFor="nl-email" className="sr-only">{placeholder}</label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={placeholder}
          disabled={state === "sending" || state === "ok"}
          className="t-small h-full min-w-0 flex-1 bg-transparent text-fg placeholder:text-muted focus:outline-none"
        />
        <button type="submit" disabled={state === "sending" || state === "ok"} className="btn btn-light h-[40px] px-4">
          <span className="btn-label">
            <span>{boton}</span>
            <span aria-hidden="true">{boton}</span>
          </span>
          <ArrowRight />
        </button>
      </div>
      <p role="status" className="t-micro mt-2 min-h-[18px] text-muted">
        {state === "ok" ? exito : state === "error" ? error : ""}
      </p>
    </form>
  );
}
