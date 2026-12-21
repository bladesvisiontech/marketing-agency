import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, locales, type Locale } from "@/lib/i18n";
import { href, INDUSTRY_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { INDUSTRY_VISUAL, imageIfExists } from "@/lib/visuals";
import { PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { ZoomMedia } from "@/components/site/Sections";
import { Split, T, fill } from "@/components/site/Text";
import AudioDemo from "@/components/site/AudioDemo";
import Visual from "@/components/site/Visual";
import Footer from "@/components/site/Footer";
import Btn from "@/components/site/Btn";
import { Plans } from "@/components/site/Voice";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs, service } from "@/lib/schema";
import { PRODUCT_NAME } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };
type Industry = { seo: { title: string; description: string }; nombre: string; h1: string; sub: string; lo_que_hizo: string[]; mas_alla: string; cierre: string; roi: string; nota_legal?: string };

export function generateStaticParams() {
  return locales.flatMap((locale) => INDUSTRY_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = (getMessages(locale).industrias_data as Record<string, Industry>)[slug];
  if (!d) return {};
  return pageMeta(locale, d.seo, `/industrias/${slug}`);
}

export default async function IndustryPage({ params }: Props) {
  const { locale, slug } = await params;
  const m = getMessages(locale);
  const d = (m.industrias_data as Record<string, Industry>)[slug];
  if (!d) notFound();
  const t = m.industria;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);
  const cta = { texto: t.hero.cta.texto, destino: fill(t.hero.cta.destino, { slug }) };
  const v = INDUSTRY_VISUAL[slug];

  return (
    <>
      <JsonLd data={graph(service(locale, { name: `${PRODUCT_NAME} · ${d.nombre}`, description: d.seo.description, path: `/industrias/${slug}`, serviceType: locale === "es" ? `Recepcionista de IA para ${d.nombre.toLowerCase()}` : `AI receptionist for ${d.nombre.toLowerCase()}`, price: m.voice.planes.items[0].precio }), breadcrumbs(locale, [[m.header.menu[3].texto, "/industrias"], [d.nombre, `/industrias/${slug}`]]))} />
      <PageHero
        size="h1"
        eyebrow={fill(t.hero.eyebrow, { nombre: d.nombre })}
        h1={d.h1}
        sub={d.sub}
        primary={{ texto: cta.texto, href: href(locale, cta.destino) }}
        qrLabel={m.ui.whatsapp_qr}
        downLabel={m.ui.bajar}
      />
      <ZoomMedia kind={v.kind} tone={v.tone} src={imageIfExists(`/images/industrias/${slug}`)} />

      <Section>
        <SectionHead h2={t.demo.h2} text={t.demo.sub} />
        <div data-reveal>
          <AudioDemo
            initial={slug}
            locale={locale}
            texts={m.microcopy.reproductor}
            ui={m.ui}
            aside={
              <div className="flex flex-col justify-between rounded-[var(--r-lg)] bg-light p-[var(--gutter)] text-ink">
                <div>
                  <h3 className="t-title">{t.demo.tarjeta_titulo}</h3>
                  {/* TODO: verificar que coincide con lo que pasa en cada grabación */}
                  <ul className="mt-6 flex flex-col">
                    {d.lo_que_hizo.map((x, i) => (
                      <li key={x} className="t-body flex items-baseline gap-4 border-t border-ink/15 py-4">
                        <span className="t-micro text-dim">0{i + 1}</span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                {d.nota_legal && <p className="t-micro mt-6 text-dim">{d.nota_legal}</p>}
              </div>
            }
          />
        </div>
      </Section>

      {/* La cuenta: cuánto vale una llamada en esta industria */}
      <Section>
        <p className="eyebrow mb-6" data-reveal>{t.roi.eyebrow}</p>
        <Split as="h2" text={d.roi} className="t-h2 max-w-[22ch] text-fg" />
        <div className="mt-10" data-reveal>
          <Btn href={href(locale, t.roi.destino)} variant="light">{t.roi.cta}</Btn>
        </div>
      </Section>

      <Plans locale={locale} planes={m.voice.planes} h2={t.planes_h2} />

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-6">
          <div className="md:col-span-5">
            <Split as="h2" text={t.mas_alla.h2} className="t-h2 max-w-[10ch] text-fg" />
            <p className="t-sub mt-8 max-w-[34ch] text-fg" data-reveal><T>{d.mas_alla}</T></p>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-reveal>
            <Visual kind={v.kind === "app" ? "dashboard" : "app"} tone="violet" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </Section>

      <Footer locale={locale} m={m} qr={qr} lead={{ h2: d.cierre, primary: { texto: t.cierre.cta, destino: cta.destino } }} />
    </>
  );
}
