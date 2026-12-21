import type { Metadata } from "next";
import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { href, INDUSTRY_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { INDUSTRY_VISUAL, imageIfExists } from "@/lib/visuals";
import { Section, SectionHead, Statement, ListRows } from "@/components/site/Blocks";
import { Split, T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";
import HeroVideo from "@/components/site/HeroVideo";
import { VoiceScene } from "@/components/site/VoiceScenes";
import { ListenThumb } from "@/components/site/ListenStage";
import PlayDemoButton from "@/components/site/PlayDemoButton";
import { LogoMark } from "@/components/site/Logo";
import CapabilityTabs from "@/components/site/CapabilityTabs";
import ExpandMedia from "@/components/site/ExpandMedia";
import { StepsFlow } from "@/components/site/StepsFlow";
import HeroBackdrop from "@/components/site/HeroBackdrop";
import AudioDemo from "@/components/site/AudioDemo";
import DragCarousel from "@/components/site/DragCarousel";
import Footer from "@/components/site/Footer";
import { Faq } from "@/components/site/Sections";
import { Plans, CompareTable, Roi, CrmSection } from "@/components/site/Voice";
import { IndustryCard } from "@/components/site/Cards";
import type { VisualKind } from "@/components/site/Visual";
import JsonLd from "@/components/JsonLd";
import { graph, voiceService, faqPage } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

/** Maqueta que acompaña a cada capacidad (mismo orden que voice.capacidades.items) */
const CAPABILITY_VISUAL: { visual: VisualKind; tone: "violet" | "blue" | "green" | "dark" }[] = [
  { visual: "call", tone: "violet" },
  { visual: "calendar", tone: "blue" },
  { visual: "app", tone: "violet" },
  { visual: "crm", tone: "dark" },
  { visual: "flow", tone: "blue" },
  { visual: "chat", tone: "green" },
  { visual: "dashboard", tone: "dark" },
  { visual: "call", tone: "blue" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).home.seo, "/");
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const h = m.home;
  const v = m.voice;
  const qr = await qrSvg(h.cta_final.cta_secundario.destino);
  const go = (d: string) => href(locale, d);
  // "No nos creas. Escúchalo." → primera frase / resto, para el titular que se expande
  const [demoBefore, ...demoRest] = h.demo.h2.split(/(?<=\.)\s/);

  return (
    <>
      <JsonLd data={graph(voiceService(locale, m), faqPage(m.faq))} />
      {/* ── Hero: copy a la izquierda, llamada real por industria a la derecha ── */}
      <section className="relative isolate grid min-h-[100svh] grid-cols-1 gap-10 px-[var(--gutter)] [&>*]:min-w-0 pb-[var(--section-y)] pt-[calc(var(--gutter)+8px)] md:grid-cols-12 md:gap-6 md:pb-[var(--section-y)] md:pt-[64px]">
        <HeroBackdrop />
        <div className="contents md:col-span-5 md:grid md:grid-rows-[1fr_auto_1fr] md:gap-y-10 md:pr-6">
          <div className="order-1 mt-12 md:order-none md:row-start-2 md:mt-0">
            <Split
              as="h1"
              text={h.hero.h1}
              insert={{ after: h.hero.h1.split(" ").length - 1, node: <LogoMark className="inline-block h-[0.72em] w-[0.72em] -translate-y-[0.02em]" /> }}
              className="t-h1 max-w-[11ch] text-fg"
            />
          </div>
          <div className="order-3 max-w-[460px] md:order-none md:row-start-3 md:self-end" data-reveal>
            <p className="t-body text-fg"><T>{h.hero.sub}</T></p>
            <a href="#crm" className="t-small mt-4 flex items-center gap-2 text-fg transition-colors hover:text-fg-strong">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h.hero.crm}
            </a>
            <div className="mt-8 flex flex-wrap gap-[6px]">
              <PlayDemoButton variant="light">{h.hero.cta_primario.texto}</PlayDemoButton>
              <Btn href={h.hero.cta_secundario.destino} variant="dark">{h.hero.cta_secundario.texto}</Btn>
            </div>
            <p className="t-micro mt-4 text-muted"><T>{h.hero.nota}</T></p>
          </div>
        </div>
        <div className="order-2 aspect-[4/5] sm:aspect-[4/3] md:order-none md:col-span-7 md:aspect-auto" data-reveal data-delay="0.1">
          <HeroVideo
            src="/video/hero-dental.mp4"
            poster="/video/hero-dental.jpg"
            t={{ chip: h.hero.demo.chip, nombre: h.hero.demo.nombre, linea: h.hero.demo.linea, cta: h.hero.demo.cta }}
          />
        </div>
      </section>

      {/* ── Industrias ── */}
      <section className="py-[var(--section-y)]">
        <div className="px-[var(--gutter)]">
          <p className="eyebrow mb-6" data-reveal>{h.industrias.eyebrow}</p>
          <Split as="h2" text={h.industrias.h2} mutedUntil={4} className="t-lead max-w-[26ch] text-fg md:t-h3" />
          <p className="t-small mt-6 max-w-[40ch] text-fg" data-reveal>{h.industrias.sub}</p>
        </div>
        <div className="mt-[var(--head-gap)]">
          <DragCarousel label={m.ui.arrastrar}>
            {INDUSTRY_SLUGS.map((slug) => (
              <IndustryCard
                key={slug}
                nombre={m.industrias_data[slug as keyof typeof m.industrias_data].nombre}
                href={go(`/industrias/${slug}`)}
                image={imageIfExists(`/images/industrias/${slug}`)}
                visual={INDUSTRY_VISUAL[slug].kind}
                tone={INDUSTRY_VISUAL[slug].tone}
              />
            ))}
            <Link
              href={go(h.industrias.item_final.destino)}
              className="group grid aspect-[3/4] w-[72vw] shrink-0 place-items-center rounded-[var(--r-md)] border border-line p-6 text-center transition-colors duration-500 hover:bg-surface sm:w-[300px] lg:w-[23vw]"
            >
              <span className="t-title text-fg">{h.industrias.item_final.texto}</span>
            </Link>
          </DragCarousel>
        </div>
      </section>

      {/* ── El problema ── */}
      <Statement eyebrow={h.problema.eyebrow} h2={h.problema.h2} text={h.problema.texto} />

      {/* ── Qué hace ── */}
      <Section>
        <SectionHead eyebrow={v.capacidades.eyebrow} h2={v.capacidades.h2} />
        <CapabilityTabs
          items={v.capacidades.items.map((it, i) => ({ ...it, href: go("/inmotion-voice"), ...CAPABILITY_VISUAL[i % CAPABILITY_VISUAL.length], scene: <VoiceScene n={i} s={v.escenas} /> }))}
        />
      </Section>

      {/* ── Demo: el orbe del titular se abre en el reproductor de las 8 industrias ── */}
      <ExpandMedia id="demo" eyebrow={h.demo.eyebrow} before={demoBefore} after={demoRest.join(" ")} thumb={<ListenThumb />}>
        <AudioDemo
          stage
          tabs={INDUSTRY_SLUGS.map((slug, i) => ({ slug, label: h.demo.pestanas[i] }))}
          initial={INDUSTRY_SLUGS[0]}
          locale={locale}
          texts={m.microcopy.reproductor}
          ui={m.ui}
        />
      </ExpandMedia>

      {/* ── Recepcionista vs. Voice ── */}
      <CompareTable c={v.comparativa} />

      {/* ── ROI ── */}
      <Roi locale={locale} roi={v.roi} />

      {/* ── Cómo funciona ── */}
      <Section>
        <SectionHead eyebrow={v.pasos.eyebrow} h2={v.pasos.h2} />
        <StepsFlow pasos={v.pasos} />
      </Section>

      <CrmSection crm={v.crm} integ={v.integraciones} />

      {/* ── Planes ── */}
      <Plans locale={locale} planes={v.planes} />


      {/* ── Preguntas ── */}
      <Faq faq={m.faq} />

      {/* ── Más allá del teléfono ── */}
      <Section>
        <SectionHead eyebrow={h.servicios.eyebrow} h2={h.servicios.h2} size="h3" />
        <ListRows items={h.servicios.items.map((it) => ({ ...it, href: go(it.destino) }))} />
      </Section>

      <Footer
        locale={locale}
        m={m}
        qr={qr}
        lead={{
          h2: h.cta_final.h2,
          sub: h.cta_final.sub,
          primary: h.cta_final.cta_primario,
          secondary: h.cta_final.cta_secundario,
        }}
      />
    </>
  );
}
