import type { Metadata } from "next";
import { getMessages, type Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { PageHero, Section } from "@/components/site/Blocks";
import ProjectFilter from "@/components/site/ProjectFilter";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).proyectos.seo, "/proyectos");
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.proyectos;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);
  const data = m.proyectos_data as Record<string, { filtros: string[] }>;
  // Los proyectos del home, con su filtro (los que aún no tienen página quedan como TODO)
  const items = m.home.proyectos.items.map((it) => {
    const slug = it.destino ? it.destino.split("/").pop() : undefined;
    const filtros = slug && data[slug] ? data[slug].filtros : it.etiquetas.includes("Inmotion Voice") ? [p.filtros[1]] : [p.filtros[2]];
    return { ...it, slug, href: it.destino ? href(locale, it.destino) : undefined, filtros };
  });

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[p.seo.title.split(" | ")[0], "/proyectos"]]))} />
      <PageHero size="h1" eyebrow={p.hero.eyebrow} h1={p.hero.h1} sub={p.hero.sub} qrLabel={m.ui.whatsapp_qr} downLabel={m.ui.bajar} />
      <Section className="pt-0">
        <ProjectFilter filtros={p.filtros} items={items} cta={p.tarjeta.cta} />
      </Section>
      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
