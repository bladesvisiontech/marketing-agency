import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, locales, type Locale } from "@/lib/i18n";
import { href, PROJECT_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { Section } from "@/components/site/Blocks";
import { Split, T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";
import Counter from "@/components/site/Counter";
import Footer from "@/components/site/Footer";
import { PROJECT_MEDIA } from "@/components/site/Cards";
import { ArrowUpRight } from "@/components/site/Icons";

type Props = { params: Promise<{ locale: Locale; slug: string }> };
type Project = {
  nombre: string;
  eyebrow: string;
  h1: string;
  ficha: { cliente: string; industria: string; servicios: string; duracion: string };
  reto: string;
  solucion: string;
  resultado: { valor: string; etiqueta: string }[];
  url_externa: string;
  testimonio?: { cita: string; nombre: string; cargo: string };
};

export function generateStaticParams() {
  return locales.flatMap((locale) => PROJECT_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = (getMessages(locale).proyectos_data as Record<string, Project>)[slug];
  if (!d) return {};
  return pageMeta(locale, { title: `${d.nombre} | Inmotion`, description: d.h1 }, `/proyectos/${slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const m = getMessages(locale);
  const d = (m.proyectos_data as Record<string, Project>)[slug];
  if (!d) notFound();
  const t = m.proyecto;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);
  const next = PROJECT_SLUGS[(PROJECT_SLUGS.indexOf(slug) + 1) % PROJECT_SLUGS.length];
  const ficha = (Object.entries(d.ficha) as [keyof typeof t.ficha, string][]).filter(([, v]) => v);

  return (
    <>
      <section className="flex flex-col px-[var(--gutter)] pb-[var(--section-y)] pt-[calc(var(--gutter)+8px)]">
        <div>
          <p className="eyebrow mb-6" data-reveal>{d.eyebrow}</p>
          <Split as="h1" text={d.h1} className="t-h1 max-w-[16ch] pr-16 text-fg" />
        </div>
        <dl className="mt-[var(--head-gap)] grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4" data-reveal>
          {ficha.map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow">{t.ficha[k]}</dt>
              <dd className="t-small mt-2 text-fg"><T>{v}</T></dd>
            </div>
          ))}
        </dl>
      </section>

      {PROJECT_MEDIA[slug] && (
        <div className="px-[var(--gutter)]">
          <div data-zoom className="overflow-hidden rounded-[var(--r-lg)] bg-surface">
            <video src={PROJECT_MEDIA[slug]} autoPlay muted loop playsInline preload="metadata" className="aspect-[16/9] w-full object-cover" aria-hidden="true" />
          </div>
        </div>
      )}

      <Section>
        <div className="grid gap-16 md:grid-cols-2 md:gap-6">
          {[
            [t.reto.h2, d.reto],
            [t.solucion.h2, d.solucion],
          ].filter(([, text]) => text).map(([h2, text]) => (
            <div key={h2}>
              <Split as="h2" text={h2} className="t-h3 text-fg" />
              <p className="t-sub mt-6 max-w-[40ch] text-fg" data-reveal><T>{text}</T></p>
            </div>
          ))}
        </div>
      </Section>

      {d.resultado.length > 0 && (
      <Section>
        <Split as="h2" text={t.resultado.h2} className="t-h3 mb-[var(--head-gap)] text-fg" />
        <div className="rule" />
        <dl className="grid gap-10 pt-8 md:grid-cols-2">
          {d.resultado.map((r) => (
            <div key={r.etiqueta} data-reveal>
              <dt className="sr-only"><T>{r.etiqueta}</T></dt>
              <dd>
                <Counter value={r.valor} className="t-h1 text-fg" />
                <p className="t-small mt-4 text-muted"><T>{r.etiqueta}</T></p>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-12" data-reveal>
          <Btn href={d.url_externa} variant="light" icon={<ArrowUpRight />}>{m.ui.sitio}</Btn>
        </div>
      </Section>
      )}

      {/* El testimonio solo aparece si es real (proyectos_data.<slug>.testimonio) */}
      {d.testimonio && (
        <Section>
          <figure className="mx-auto max-w-[36ch] text-center">
            <blockquote className="t-h3 text-fg"><T>{d.testimonio.cita}</T></blockquote>
            <figcaption className="t-small mt-8 text-muted">{d.testimonio.nombre} · {d.testimonio.cargo}</figcaption>
          </figure>
        </Section>
      )}

      <Section className="py-[var(--section-y)]">
        <Link href={href(locale, `/proyectos/${next}`)} className="group flex items-center justify-between border-t border-line pt-8">
          <span className="t-h3 text-fg transition-colors duration-300 group-hover:text-fg-strong">{t.siguiente}</span>
          <span className="t-small text-muted">{(m.proyectos_data as Record<string, Project>)[next].nombre}</span>
        </Link>
      </Section>

      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
