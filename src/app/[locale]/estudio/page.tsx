import type { Metadata } from "next";
import { getMessages, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { PageHero, Section, SectionHead, FeatureGrid, Stats } from "@/components/site/Blocks";
import { Split, T } from "@/components/site/Text";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).estudio.seo, "/estudio");
}

export default async function StudioPage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.estudio;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[p.seo.title.split(" | ")[0], "/estudio"]]))} />
      <PageHero size="h1" eyebrow={p.hero.eyebrow} h1={p.hero.h1} sub={p.hero.sub} qrLabel={m.ui.whatsapp_qr} downLabel={m.ui.bajar} />

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <Split as="h2" text={p.historia.h2} className="t-h2 text-fg md:col-span-4" />
          <p className="t-lead text-fg md:col-span-7 md:col-start-6" data-reveal><T>{p.historia.texto}</T></p>
        </div>
      </Section>

      <Section>
        <SectionHead h2={p.valores.h2} />
        <FeatureGrid items={p.valores.items} cols={4} variant="lines" />
      </Section>

      {p.equipo.items.length > 0 && (
      <Section>
        <SectionHead h2={p.equipo.h2} />
        <ul className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
          {(p.equipo.items as { nombre: string; rol: string; linea: string }[]).map((x, i) => (
            <li key={i} data-reveal>
              <div className="aspect-[4/5] rounded-[var(--r-lg)] bg-surface" />
              <p className="t-title mt-4 text-fg"><T>{x.nombre}</T></p>
              <p className="t-small text-muted"><T>{x.rol}</T></p>
              <p className="t-small mt-2 text-fg"><T>{x.linea}</T></p>
            </li>
          ))}
        </ul>
      </Section>
      )}

      <Section>
        <Stats h2={p.cifras.h2} items={p.cifras.items} />
      </Section>

      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
