import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, locales, type Locale } from "@/lib/i18n";
import { href, LEGAL_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { PageHero, Section } from "@/components/site/Blocks";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale; slug: string }> };
type LegalDoc = {
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  secciones: { h2: string; texto: string[] }[];
};

function getDoc(locale: Locale, slug: string): LegalDoc | null {
  if (!LEGAL_SLUGS.includes(slug)) return null;
  return (getMessages(locale).legal_paginas as unknown as Record<string, LegalDoc>)[slug] ?? null;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => LEGAL_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const doc = getDoc(locale, slug);
  if (!doc) return {};
  return pageMeta(locale, doc.seo, `/legal/${slug}`);
}

export default async function LegalPage({ params }: Props) {
  const { locale, slug } = await params;
  const doc = getDoc(locale, slug);
  if (!doc) notFound();
  const m = getMessages(locale);
  const ui = m.legal_paginas.ui;
  const others = m.footer.legal.links.filter((l) => l.destino !== `/legal/${slug}`);

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[doc.h1.replace(/\.$/, ""), `/legal/${slug}`]]))} />
      <PageHero size="h1" eyebrow={ui.eyebrow} h1={doc.h1} sub={doc.intro} note={ui.actualizado} qrLabel={m.ui.whatsapp_qr} downLabel={m.ui.bajar} />

      <Section>
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <ol className="flex flex-col gap-12 md:col-span-8">
            {doc.secciones.map((s, i) => (
              <li key={s.h2} className="grid gap-4 border-t border-line pt-6 md:grid-cols-8 md:gap-6">
                <h2 className="t-title text-fg md:col-span-3">
                  <span className="mr-3 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {s.h2}
                </h2>
                <div className="flex flex-col gap-4 md:col-span-5">
                  {s.texto.map((p) => (
                    <p key={p} className="t-body text-fg">{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <aside className="md:col-span-3 md:col-start-10">
            <div className="md:sticky md:top-[96px]">
              <p className="eyebrow mb-4">{ui.otras}</p>
              <ul className="border-t border-line">
                {others.map((l) => (
                  <li key={l.destino} className="border-b border-line">
                    <Link href={href(locale, l.destino)} className="link-u t-small block py-3 text-fg">{l.texto}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Footer locale={locale} m={m} />
    </>
  );
}
