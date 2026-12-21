"use client";

// Panel lateral claro con el QR de WhatsApp (el "Scan the QR Code" de la referencia).
// Se abre desde cualquier botón QR (evento "open-whatsapp").

import { lenis } from "@/lib/lenis";
import { useEffect, useRef, useState } from "react";
import { Close, WhatsApp } from "@/components/site/Icons";
import { T } from "@/components/site/Text";

export default function WhatsAppPanel({
  qr,
  url,
  title,
  text,
  open: openLabel,
  close,
}: {
  qr: string;
  url: string;
  title: string;
  text: string;
  open: string;
  close: string;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-whatsapp", show);
    return () => window.removeEventListener("open-whatsapp", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis()?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis()?.start();
    };
  }, [open]);

  return (
    <div className={`fixed inset-0 z-[70] transition-[visibility] duration-700 ${open ? "visible" : "invisible"}`} role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-bg/50 transition-opacity duration-700 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        className={`absolute bottom-0 right-0 top-0 flex w-full max-w-[460px] flex-col bg-light p-8 text-ink transition-transform duration-700 ease-[var(--ease)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label={close} className="ml-auto grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/10">
          <Close />
        </button>
        <h2 className="t-h3 mt-6">{title}</h2>
        <p className="t-small mt-6 max-w-[34ch] text-dim">{text}</p>
        <div className="mt-8 flex items-center gap-5 rounded-[var(--r-md)] border border-ink/15 p-6">
          {/* TODO: dato real — mientras el número sea [número] el QR apunta a un enlace de ejemplo */}
          <div className={`h-32 w-32 shrink-0 ${url.includes("[") ? "todo" : ""}`} dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="t-micro text-dim"><T>{url}</T></p>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 self-start text-fg">
          <span className="btn-label">
            <span>{openLabel}</span>
            <span aria-hidden="true">{openLabel}</span>
          </span>
          <WhatsApp />
        </a>
      </aside>
    </div>
  );
}
