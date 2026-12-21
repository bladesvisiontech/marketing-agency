import type { Metadata } from "next";
import { getMessages, type Locale } from "@/lib/i18n";
import { INDUSTRY_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { PageHero, Section, SectionHead, FeatureGrid } from "@/components/site/Blocks";
import { Faq } from "@/components/site/Sections";
import { Plans, CompareTable, Roi, CrmSection, DayTimeline } from "@/components/site/Voice";
import { StepsFlow } from "@/components/site/StepsFlow";
import AudioDemo from "@/components/site/AudioDemo";
import Footer from "@/components/site/Footer";
import { SimulatedVoiceOrb } from "@/components/ui/voice-orb-demo";
import JsonLd from "@/components/JsonLd";
import { graph, voiceService, faqPage, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale)["inmotion-voice"].seo, "/inmotion-voice");
}

export default async function InmotionVoicePage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m["inmotion-voice"];
  const v = m.voice;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);

  return (
    <>
      <JsonLd data={graph(voiceService(locale, m), faqPage(m.faq), breadcrumbs(locale, [["Inmotion Voice", "/inmotion-voice"]]))} />
      <PageHero
        eyebrow={p.hero.eyebrow}
        h1={p.hero.h1}
        sub={p.hero.sub}
        primary={{ texto: p.hero.cta_primario.texto, href: p.hero.cta_primario.destino }}
        secondary={{ texto: p.hero.cta_secundario.texto, href: p.hero.cta_secundario.destino }}
        note={p.hero.nota}
        qrLabel={m.ui.whatsapp_qr}
        downLabel={m.ui.bajar}
        aside={<SimulatedVoiceOrb className="w-[180px] md:w-[220px]" />}
      />

      <DayTimeline dia={p.dia} />

      <Section>
        <SectionHead eyebrow={v.capacidades.eyebrow} h2={v.capacidades.h2} />
        <FeatureGrid items={v.capacidades.items} cols={4} />
      </Section>

      <Section id="demos">
        <SectionHead h2={p.demos.h2} text={p.demos.sub} />
        <div data-reveal>
          <AudioDemo
            tabs={INDUSTRY_SLUGS.map((slug, i) => ({ slug, label: m.home.demo.pestanas[i] }))}
            initial={INDUSTRY_SLUGS[0]}
            locale={locale}
            texts={m.microcopy.reproductor}
            ui={m.ui}
          />
        </div>
      </Section>

      <CompareTable c={v.comparativa} />
      <Roi locale={locale} roi={v.roi} />
      <Plans locale={locale} planes={v.planes} />

      <Section>
        <SectionHead eyebrow={v.pasos.eyebrow} h2={v.pasos.h2} />
        <StepsFlow pasos={v.pasos} />
      </Section>

      <Section>
        <SectionHead eyebrow={p.seguridad.eyebrow} h2={p.seguridad.h2} />
        <FeatureGrid items={p.seguridad.items} cols={4} variant="lines" />
      </Section>

      <CrmSection crm={v.crm} integ={v.integraciones} />
      <Faq faq={m.faq} />

      <Footer
        locale={locale}
        m={m}
        qr={qr}
        lead={{ h2: p.cierre.h2, primary: { texto: p.cierre.cta.texto, destino: p.cierre.cta.destino } }}
      />
    </>
  );
}
