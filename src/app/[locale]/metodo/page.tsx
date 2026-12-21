import type { Metadata } from "next";
import { getMessages, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { PageHero, Section, SectionHead, FeatureGrid } from "@/components/site/Blocks";
import { T } from "@/components/site/Text";
import { StepsFlow } from "@/components/site/StepsFlow";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).metodo.seo, "/metodo");
}

export default async function MethodPage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.metodo;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[p.seo.title.split(" | ")[0], "/metodo"]]))} />
      <PageHero size="h1" eyebrow={p.hero.eyebrow} h1={p.hero.h1} sub={p.hero.sub} qrLabel={m.ui.whatsapp_qr} downLabel={m.ui.bajar} />

      <Section className="pt-0">
        <SectionHead eyebrow={p.activacion.eyebrow} h2={p.activacion.h2} />
        <StepsFlow pasos={m.voice.pasos} />
      </Section>

      <Section className="pb-0">
        <SectionHead h2={p.proyectos_h2} />
      </Section>

      {/* Línea de tiempo vertical: número fijo a la izquierda mientras el paso cruza */}
      <Section className="pt-0">
        <ol>
          {p.pasos.map((s) => (
            <li key={s.numero} className="grid gap-6 border-t border-line py-12 md:grid-cols-12" data-reveal>
              <div className="md:col-span-5">
                <div className="md:sticky md:top-[var(--gutter)]">
                  <span className="t-mega block leading-none text-dim">{String(s.numero).padStart(2, "0")}</span>
                </div>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                {s.duracion && <p className="eyebrow"><T>{s.duracion}</T></p>}
                <h2 className="t-h2 mt-3 text-fg">{s.titulo}</h2>
                <p className="t-sub mt-6 max-w-[36ch] text-fg"><T>{s.texto}</T></p>
                <p className="t-small mt-8 inline-flex items-center gap-3 rounded-full bg-surface px-4 py-2 text-fg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="text-muted">{p.entregable_label}:</span> {s.entregable}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead h2={p.compromisos.h2} />
        <FeatureGrid items={p.compromisos.items} cols={4} />
      </Section>

      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
