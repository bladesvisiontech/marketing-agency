import type { Metadata } from "next";
import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { href, INDUSTRY_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { INDUSTRY_VISUAL, imageIfExists } from "@/lib/visuals";
import { PageHero, Section } from "@/components/site/Blocks";
import Visual from "@/components/site/Visual";
import Footer from "@/components/site/Footer";
import MiniPlayer from "@/components/site/MiniPlayer";
import { ArrowUpRight } from "@/components/site/Icons";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).industrias.seo, "/industrias");
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.industrias;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);
  const data = m.industrias_data as Record<string, { nombre: string; h1: string }>;

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[m.header.menu[3].texto, "/industrias"]]))} />
      <PageHero size="h1" eyebrow={p.hero.eyebrow} h1={p.hero.h1} sub={p.hero.sub} qrLabel={m.ui.whatsapp_qr} downLabel={m.ui.bajar} />
      <Section className="pt-0">
        <ul className="grid gap-[10px] sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SLUGS.map((slug, i) => {
            const v = INDUSTRY_VISUAL[slug];
            return (
              <li key={slug} className="group relative flex flex-col overflow-hidden rounded-[var(--r-lg)] bg-surface" data-reveal data-delay={String((i % 3) * 0.06)}>
                <Link href={href(locale, `/industrias/${slug}`)} className="absolute inset-0 z-[1]" aria-label={data[slug].nombre} />
                <Visual kind={v.kind} tone={v.tone} src={imageIfExists(`/images/industrias/${slug}`)} className="aspect-[16/11] w-full rounded-none transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.03]" />
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <p className="eyebrow">{data[slug].nombre}</p>
                    <h2 className="t-title mt-2 text-fg">{data[slug].h1}</h2>
                  </div>
                  <div className="relative z-[2] flex items-center justify-between">
                    {/* Mini reproductor de 15 s */}
                    <MiniPlayer src={`/audio/${slug}-${locale}.m4a`} label={m.microcopy.reproductor.play} pauseLabel={m.microcopy.reproductor.pause} />
                    <span className="icon-btn bg-bg transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
          <li className="flex min-h-[320px] flex-col justify-between rounded-[var(--r-lg)] bg-light p-8 text-ink" data-reveal>
            <p className="t-title max-w-[22ch]">{p.tarjeta_final.texto}</p>
            <Link href={href(locale, p.tarjeta_final.destino)} className="icon-btn self-start bg-ink text-fg hover:bg-surface" aria-label={m.header.cta.texto}>
              <ArrowUpRight />
            </Link>
          </li>
        </ul>
      </Section>
      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
