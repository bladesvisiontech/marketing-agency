// Pie de página: bloque grande de cierre, QR de WhatsApp, columnas de enlaces,
// newsletter, contacto, legal y la palabra "inmotion" gigante cortada al borde.

import Link from "next/link";
import { href } from "@/lib/routes";
import type { Locale, Messages } from "@/lib/i18n";
import { LogoWord } from "@/components/site/Logo";
import { Split, T } from "@/components/site/Text";
import Logo from "@/components/site/Logo";
import Btn from "@/components/site/Btn";
import Newsletter from "@/components/site/Newsletter";
import BackToTop from "@/components/site/BackToTop";

export type FooterLead = {
  h2: string;
  sub?: string;
  primary: { texto: string; destino: string };
  secondary?: { texto: string; destino: string };
};

export default function Footer({
  locale,
  m,
  lead,
}: {
  locale: Locale;
  m: Messages;
  /** Sin uso (el QR de WhatsApp se quitó hasta tener número) */
  qr?: string;
  /** Bloque grande de arriba. Por defecto, footer.bloque_grande; el home usa su cta_final. */
  lead?: FooterLead;
}) {
  const f = m.footer;
  const big: FooterLead = lead ?? {
    h2: f.bloque_grande.titulo,
    primary: { texto: f.bloque_grande.cta, destino: f.bloque_grande.destino },
  };

  return (
    <footer className="relative overflow-hidden pt-[var(--section-y)]">
      <div className="px-[var(--gutter)] text-center">
        <Split as="h2" text={big.h2} className="t-display mx-auto max-w-[14ch] text-fg" />
        {big.sub && (
          <p className="t-sub mx-auto mt-6 max-w-[34ch] text-fg" data-reveal>
            <T>{big.sub}</T>
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-[6px]" data-reveal>
          <Btn href={href(locale, big.primary.destino)} variant="primary">{big.primary.texto}</Btn>
          {big.secondary && (
            <Btn href={href(locale, big.secondary.destino)} variant="light">{big.secondary.texto}</Btn>
          )}
        </div>
      </div>

      <div className="mt-[calc(var(--section-y)*2)] px-[var(--gutter)]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          {/* Marca */}
          <div className="md:col-span-3">
            <Logo className="text-[22px] text-fg-strong" label="Inmotion" />
            <p className="t-micro mt-4 max-w-[26ch] text-muted">{f.frase_marca}</p>
          </div>

          {/* Columnas */}
          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8" aria-label="Footer">
            {f.columnas.map((col) => (
              <div key={col.titulo}>
                <p className="eyebrow mb-3">{col.titulo}</p>
                <ul className="flex flex-col gap-[6px]">
                  {col.links.map((l) => (
                    <li key={l.texto}>
                      <Link href={href(locale, l.destino)} className="link-u t-small text-fg hover:text-fg-strong">
                        {l.texto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="hidden justify-end md:col-span-1 md:flex">
            <BackToTop label={m.ui.subir} />
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Newsletter
              locale={locale}
              texto={f.newsletter.texto}
              placeholder={f.newsletter.placeholder}
              boton={f.newsletter.boton}
              exito={f.newsletter.exito}
              error={m.microcopy.form_error}
            />
          </div>
          <div className="t-small flex flex-wrap items-start gap-x-6 gap-y-2 text-fg md:col-span-7 md:justify-end">
            <a href={`mailto:${f.contacto.email}`} className="link-u hover:text-fg-strong">{f.contacto.email}</a>
            <a href={`tel:+1${f.contacto.telefono.replace(/\D/g, "")}`} className="link-u hover:text-fg-strong">{f.contacto.telefono}</a>
            <span>{f.contacto.paises}</span>
          </div>
        </div>

        <div className="rule mt-10" />
        <div className="t-micro flex flex-wrap items-center justify-between gap-4 py-5 text-muted">
          <span>{f.legal.copyright}</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {f.legal.links.map((l) => (
              <li key={l.destino}>
                <Link href={href(locale, l.destino)} className="link-u hover:text-fg">{l.texto}</Link>
              </li>
            ))}
          </ul>
          <span className="md:hidden">
            <BackToTop label={m.ui.subir} />
          </span>
        </div>
      </div>

      {/* Palabra gigante cortada por el borde inferior */}
      <div className="relative mt-4 h-[17vw] overflow-hidden" aria-hidden="true">
        <LogoWord className="absolute left-[var(--gutter)] top-0 h-auto w-[calc(100%-2*var(--gutter))] text-fg" />
      </div>
    </footer>
  );
}
