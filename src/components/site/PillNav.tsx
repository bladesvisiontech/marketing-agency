"use client";

// Navegación principal: una píldora fija abajo al centro. Arriba de la página es solo el
// símbolo; al bajar (o al pasar el mouse) se abre en [menú · símbolo · Hablemos].
// El botón de menú abre el panel completo con el megamenú de Soluciones.

import { lenis } from "@/lib/lenis";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo, { LogoMark } from "@/components/site/Logo";
import { href, switchLocale } from "@/lib/routes";
import type { Locale, Messages } from "@/lib/i18n";

type Props = {
  locale: Locale;
  header: Messages["header"];
  megamenu: Messages["megamenu"];
  ui: Messages["ui"];
};

export default function PillNav({ locale, header, megamenu, ui }: Props) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setExpanded(window.scrollY > window.innerHeight * 0.4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis()?.stop();
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("a, button")];
        const [a, z] = [items[0], items[items.length - 1]];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const opener = openerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis()?.start();
      opener?.focus();
    };
  }, [open]);

  const wide = expanded || hover;

  /** Selector ES / EN (fuera del menú) */
  const langs = (cls = "") => (
    <div className={`flex items-center gap-1 rounded-full bg-surface/80 p-1 backdrop-blur-md ${cls}`} role="group" aria-label={ui.idioma}>
      {(["es", "en"] as const).map((l) => (
        <a
          key={l}
          href={switchLocale(pathname, l)}
          hrefLang={l}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000`;
          }}
          aria-current={l === locale ? "true" : undefined}
          className={`t-micro grid h-9 min-w-10 place-items-center rounded-full px-3 transition-colors duration-300 ${l === locale ? "bg-light text-ink" : "text-fg hover:text-fg-strong"}`}
        >
          {header.idioma[l]}
        </a>
      ))}
    </div>
  );
  const sol = megamenu.soluciones;

  return (
    <>
      {/* Móvil: logo arriba a la derecha, como firma */}
      <Link
        href={href(locale, "/")}
        aria-label={header.logo}
        className={`fixed right-[var(--gutter)] top-[var(--gutter)] z-40 text-fg transition-opacity duration-300 hover:opacity-70 md:hidden ${expanded ? "pointer-events-none opacity-0" : ""}`}
      >
        <Logo className="text-[18px] text-fg-strong" label={header.logo} />
      </Link>

      {/* Móvil: idioma arriba a la izquierda */}
      <div className={`fixed left-[var(--gutter)] top-[calc(var(--gutter)-6px)] z-40 transition-opacity duration-300 md:hidden ${expanded ? "pointer-events-none opacity-0" : ""}`}>
        {langs()}
      </div>

      {/* Escritorio: barra superior — logo a la izquierda; menú y CTA a la derecha */}
      <header
        className={`fixed inset-x-0 top-0 z-50 hidden items-center justify-between px-[var(--gutter)] py-[18px] transition-[background-color,backdrop-filter] duration-500 md:flex ${expanded ? "bg-bg/70 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <Link href={href(locale, "/")} aria-label={header.logo} className="text-fg transition-opacity duration-300 hover:opacity-70">
          <Logo className="text-[22px] text-fg-strong" label={header.logo} />
        </Link>
        <div className="flex items-center gap-[6px]">
          {langs("mr-2")}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={ui.menu_abrir}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group grid h-[44px] w-[44px] place-items-center rounded-full bg-light text-ink transition-transform duration-500 ease-[var(--ease)] hover:scale-105"
          >
            <span className="flex w-[18px] flex-col gap-[5px]">
              <span className="h-px w-full bg-ink transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-[2px]" />
              <span className="h-px w-full bg-ink transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-x-[2px]" />
            </span>
          </button>
          <Link href={href(locale, header.cta.destino)} className="btn btn-primary h-[44px]">
            <span className="btn-label">
              <span>{header.cta.texto}</span>
              <span aria-hidden="true">{header.cta.texto}</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Móvil: píldora inferior */}
      <nav
        aria-label="Principal"
        className="fixed bottom-[24px] left-1/2 z-50 -translate-x-1/2 md:hidden"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className={`relative flex h-[44px] items-center overflow-hidden rounded-full bg-light text-ink shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-[width] duration-700 ease-[var(--ease)] ${wide ? "w-[232px] md:w-[300px]" : "w-[44px]"}`}
        >
          <button
            ref={openerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={ui.menu_abrir}
            aria-expanded={open}
            aria-controls="site-menu"
            className={`absolute left-0 grid h-[44px] w-[56px] place-items-center transition-opacity duration-500 ${wide ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <span className="flex w-[18px] flex-col gap-[5px]">
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-full bg-ink" />
            </span>
          </button>
          <Link
            href={href(locale, "/")}
            aria-label={header.logo}
            className={`absolute grid h-[44px] w-[44px] place-items-center transition-[left] duration-700 ease-[var(--ease)] ${wide ? "left-[56px] md:left-[86px]" : "left-0"}`}
          >
            <LogoMark className="h-[22px] w-[22px]" />
          </Link>
          <Link
            href={href(locale, header.cta.destino)}
            className={`btn btn-dark absolute right-[2px] h-[40px] px-5 text-fg transition-opacity duration-500 ${wide ? "opacity-100" : "pointer-events-none opacity-0"}`}
            tabIndex={wide ? 0 : -1}
          >
            <span className="btn-label">
              <span>{header.cta.texto}</span>
              <span aria-hidden="true">{header.cta.texto}</span>
            </span>
          </Link>
        </div>
      </nav>

      {/* Panel del menú */}
      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ui.menu_abrir}
        onClick={(e) => {
          // Cerrar el panel al elegir un enlace
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className={`fixed inset-0 z-[60] transition-[visibility] duration-700 ${open ? "visible" : "invisible"}`}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-bg/60 backdrop-blur-md transition-opacity duration-700 ease-[var(--ease)] ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute inset-x-[10px] bottom-[10px] top-[10px] flex flex-col overflow-y-auto rounded-[var(--r-lg)] bg-surface p-[var(--gutter)] transition-[transform,opacity] duration-700 ease-[var(--ease)] md:inset-x-[var(--gutter)] md:bottom-auto md:top-[var(--gutter)] md:max-h-[86vh] ${open ? "translate-y-0 opacity-100" : "translate-y-[12%] opacity-0 md:-translate-y-[12%]"}`}
        >
          <div className="flex items-center justify-between">
            <p className="eyebrow">{header.menu[0].texto}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label={ui.menu_cerrar} className="icon-btn bg-bg">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>

          <div className="mt-8 grid flex-1 gap-10 md:mt-12 md:grid-cols-12 md:gap-6">
            {/* Soluciones (megamenú) */}
            <div className="md:col-span-7">
              <ul className="border-t border-line">
                {sol.items.map((it, i) => (
                  <li key={it.destino} className="border-b border-line">
                    <Link
                      href={href(locale, it.destino)}
                      className={`group flex items-baseline gap-4 py-3 transition-[transform,opacity] duration-700 ease-[var(--ease)] md:py-4 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                      style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                    >
                      <span className="t-micro w-6 text-muted">{it.numero}</span>
                      <span className="t-title text-fg transition-colors duration-300 group-hover:text-fg-strong">{it.titulo}</span>
                      <span className="t-small ml-auto hidden text-muted transition-colors duration-300 group-hover:text-fg md:block">
                        {it.descripcion}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 md:col-span-5">
              <ul className="flex flex-col">
                {header.menu.slice(1).map((m, i) => (
                  <li key={m.texto}>
                    <Link
                      href={href(locale, m.destino ?? "/")}
                      aria-current={pathname.startsWith(href(locale, m.destino ?? "/")) ? "page" : undefined}
                      className={`t-h3 inline-block text-fg transition-[transform,opacity,color] duration-700 ease-[var(--ease)] hover:text-fg-strong aria-[current=page]:text-accent ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                      style={{ transitionDelay: open ? `${180 + i * 50}ms` : "0ms" }}
                    >
                      {m.texto}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Destacado: Inmotion AI */}
              <Link
                href={href(locale, sol.destacado.destino)}
                className="group mt-auto flex items-end justify-between gap-4 rounded-[var(--r-md)] bg-light p-5 text-ink"
              >
                <span>
                  <span className="t-title block">{sol.destacado.titulo}</span>
                  <span className="t-small block text-dim">{sol.destacado.texto}</span>
                </span>
                <span className="btn btn-dark shrink-0 text-fg">
                  <span className="btn-label">
                    <span>{sol.destacado.cta}</span>
                    <span aria-hidden="true">{sol.destacado.cta}</span>
                  </span>
                </span>
              </Link>
              <Link href={href(locale, header.cta.destino)} className="btn btn-primary self-start">
                <span className="btn-label">
                  <span>{header.cta.texto}</span>
                  <span aria-hidden="true">{header.cta.texto}</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
