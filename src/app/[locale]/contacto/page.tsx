import type { Metadata } from "next";
import { getMessages, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { Split, T } from "@/components/site/Text";
import ContactForm from "@/components/site/ContactForm";
import Footer from "@/components/site/Footer";
import { ArrowUpRight } from "@/components/site/Icons";
import { INDUSTRY_SLUGS } from "@/lib/routes";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, getMessages(locale).contacto.seo, "/contacto");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const m = getMessages(locale);
  const p = m.contacto;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);

  return (
    <>
      <JsonLd data={graph(breadcrumbs(locale, [[p.seo.title.split(" | ")[0], "/contacto"]]))} />
      <section className="grid gap-12 px-[var(--gutter)] pb-[var(--section-y)] pt-[calc(var(--gutter)+8px)] md:grid-cols-12 md:gap-6">
        <div className="flex flex-col justify-between gap-10 md:col-span-5">
          <div>
            <p className="eyebrow mb-6" data-reveal>{p.hero.eyebrow}</p>
            <Split as="h1" text={p.hero.h1} className="t-h1 max-w-[10ch] text-fg" />
            <p className="t-body mt-8 max-w-[38ch] text-fg" data-reveal><T>{p.hero.sub}</T></p>
          </div>
          <ul className="border-t border-line" data-reveal>
            {p.otras_vias.map((v) => {
              const pending = v.destino.includes("[");
              const external = v.destino.startsWith("http");
              return (
                <li key={v.texto} className="border-b border-line">
                  <a
                    href={pending ? undefined : v.destino}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="t-title block text-fg"><T>{v.texto}</T></span>
                      {(v as { nota?: string }).nota && <span className="t-micro text-muted">{(v as { nota?: string }).nota}</span>}
                    </span>
                    {/* TODO: dato real en los destinos con [corchetes] */}
                    <span className={`icon-btn shrink-0 transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45 ${pending ? "todo" : ""}`}>
                      <ArrowUpRight />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-[10vh]" data-reveal>
          <ContactForm locale={locale} form={p.formulario} industrySlugs={INDUSTRY_SLUGS} />
        </div>
      </section>
      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
