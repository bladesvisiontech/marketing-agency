import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, locales, type Locale, type Messages } from "@/lib/i18n";
import { href, SOLUTION_SLUGS } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { qrSvg } from "@/lib/qr";
import { SOLUTION_VISUAL, imageIfExists } from "@/lib/visuals";
import { PageHero, Section, SectionHead, FeatureGrid, ListRows, Closing } from "@/components/site/Blocks";
import { ZoomMedia } from "@/components/site/Sections";
import { Plans, VoiceBoost } from "@/components/site/Voice";
import { Split, T } from "@/components/site/Text";
import Btn from "@/components/site/Btn";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbs, service } from "@/lib/schema";

/** Slug de la URL → clave de la página en los mensajes */
const KEYS = {
  "paginas-web": "sol-web",
  "desarrollo-a-la-medida": "sol-desarrollo",
  branding: "sol-branding",
  "marketing-digital": "sol-marketing",
} as const;
type Slug = keyof typeof KEYS;

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => SOLUTION_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = KEYS[slug as Slug];
  if (!key) return {};
  return pageMeta(locale, getMessages(locale)[key].seo, `/soluciones/${slug}`);
}

type Item = { titulo: string; texto: string; destino?: string; precio?: string; cta_pago?: string };
type Block = { tipo: string; h2: string; items?: Item[]; columnas?: string[]; filas?: string[][] };
type ServicePage = {
  hero: { eyebrow: string; h1: string; sub: string };
  bloque_principal: Block;
  bloque_secundario?: Block;
  intro?: { h2: string; sub: string; cta_primario: Link; cta_secundario: Link };
  incluye?: { eyebrow: string; h2: string; items: string[] };
  problemas?: { eyebrow: string; h2: string; items: { problema: string; solucion: string }[] };
  voice: { eyebrow: string; h2: string; texto: string; cta: string; destino: string };
  cierre: { h2: string; cta: string; destino: string; texto?: string };
};
type Link = { texto: string; destino: string };

const Check = () => (
  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-ink">
    <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
);

/** Intro: titular + bajada a la izquierda, dos acciones a la derecha */
function Intro({ intro, locale }: { intro: NonNullable<ServicePage["intro"]>; locale: Locale }) {
  const to = (d: string) => (d.startsWith("#") ? d : href(locale, d));
  return (
    <Section>
      <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:items-end md:gap-6">
        <div className="md:col-span-8">
          <Split as="h2" text={intro.h2} className="t-h2 max-w-[16ch] text-fg" />
          <p className="t-sub mt-6 max-w-[36ch] text-muted" data-reveal><T>{intro.sub}</T></p>
        </div>
        <div className="flex flex-wrap gap-[6px] md:col-span-4 md:justify-end" data-reveal>
          <Btn href={to(intro.cta_primario.destino)} variant="primary">{intro.cta_primario.texto}</Btn>
          <Btn href={to(intro.cta_secundario.destino)} variant="dark" external={intro.cta_secundario.destino.startsWith("#")}>{intro.cta_secundario.texto}</Btn>
        </div>
      </div>
    </Section>
  );
}

/** Qué incluye: lista con check, en rejilla */
function Includes({ data }: { data: NonNullable<ServicePage["incluye"]> }) {
  return (
    <Section>
      <SectionHead eyebrow={data.eyebrow} h2={data.h2} />
      <ul className="grid grid-cols-2 gap-[10px] lg:grid-cols-4">
        {data.items.map((it, i) => (
          <li key={it} className="card flex min-h-[120px] flex-col justify-between gap-5 p-4 sm:p-6 md:min-h-[150px]" data-reveal data-delay={String((i % 4) * 0.05)}>
            <div className="flex items-center justify-between">
              <Check />
              <span className="t-micro tabular-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="t-title text-fg">{it}</h3>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Problemas que resolvemos: la queja del cliente → nuestra respuesta */
function Problems({ data }: { data: NonNullable<ServicePage["problemas"]> }) {
  return (
    <Section>
      <SectionHead eyebrow={data.eyebrow} h2={data.h2} />
      <ul className="grid gap-[10px] md:grid-cols-2">
        {data.items.map((it, i) => (
          <li key={it.problema} className="card flex flex-col justify-between gap-10 p-7 md:min-h-[260px] md:p-9" data-reveal data-delay={String((i % 2) * 0.06)}>
            <p className="t-h3 max-w-[18ch] text-muted">“{it.problema}”</p>
            <p className="t-body flex items-center gap-3 border-t border-line pt-6 text-fg">
              <Check />
              {it.solucion}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function MainBlock({ block, locale }: { block: Block; locale: Locale; m: Messages }) {
  const items = (block.items ?? []).map((it) => ({ ...it, href: it.destino ? href(locale, it.destino) : undefined }));
  switch (block.tipo) {
    case "entregables":
    case "lista":
      return <ListRows items={items} />;
    case "grid":
      return <FeatureGrid items={items} cols={2} />;
    case "tarjetas":
      return <FeatureGrid items={items} cols={3} />;
    case "columnas":
      return <FeatureGrid items={items} cols={3} variant="lines" />;
    case "precios":
      return (
        <ul className={`grid gap-[10px] sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {items.map((it, i) => (
            <li key={it.titulo} className={`flex min-h-[360px] flex-col justify-between rounded-[var(--r-lg)] p-7 ${i === 0 ? "bg-light text-ink" : "bg-surface text-fg"}`} data-reveal data-delay={String(i * 0.06)}>
              <div>
                <h3 className="t-title">{it.titulo}</h3>
                <p className={`t-small mt-3 ${i === 0 ? "text-dim" : "text-muted"}`}><T>{it.texto}</T></p>
              </div>
              <div>
                {it.precio && <p className="t-h3 mt-10 leading-none"><T>{it.precio}</T></p>}
              </div>
            </li>
          ))}
        </ul>
      );
    case "comparativa":
      return (
        <div className="overflow-hidden rounded-[var(--r-lg)]" role="table" aria-label={block.h2}>
          <div className="grid grid-cols-2 gap-[2px]" role="row">
            {block.columnas!.map((c, i) => (
              <div key={c} role="columnheader" className={`t-small px-6 py-4 ${i === 0 ? "bg-surface text-muted" : "bg-light text-ink"}`}>{c}</div>
            ))}
          </div>
          {block.filas!.map((f, r) => (
            <div key={r} className="mt-[2px] grid grid-cols-2 gap-[2px]" role="row" data-reveal>
              <div role="cell" className="t-body bg-surface px-6 py-7 text-muted line-through decoration-dim/70">{f[0]}</div>
              <div role="cell" className="t-body bg-surface-2 px-6 py-7 text-fg">{f[1]}</div>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default async function SolutionPage({ params }: Props) {
  const { locale, slug } = await params;
  const key = KEYS[slug as Slug];
  if (!key) notFound();
  const m = getMessages(locale);
  const page = m[key] as ServicePage;
  const qr = await qrSvg(m.home.cta_final.cta_secundario.destino);
  const v = SOLUTION_VISUAL[slug];
  const main = page.bloque_principal;
  const second = page.bloque_secundario;

  return (
    <>
      <JsonLd data={graph(service(locale, { name: page.hero.eyebrow.replace(/[()\d·]/g, "").trim(), description: page.hero.sub, path: `/soluciones/${slug}`, serviceType: page.hero.eyebrow.replace(/[()\d·]/g, "").trim(), price: main.items?.find((it) => it.precio)?.precio }), breadcrumbs(locale, [[page.hero.eyebrow.replace(/[()\d·]/g, "").trim(), `/soluciones/${slug}`]]))} />
      <PageHero
        size="h1"
        eyebrow={page.hero.eyebrow}
        h1={page.hero.h1}
        sub={page.hero.sub}
        primary={page.intro ? { texto: page.intro.cta_primario.texto, href: href(locale, page.intro.cta_primario.destino) } : { texto: page.cierre.cta, href: href(locale, page.cierre.destino) }}
        qrLabel={m.ui.whatsapp_qr}
        downLabel={m.ui.bajar}
      />
      <ZoomMedia kind={v.kind} tone={v.tone} src={imageIfExists(`/images/soluciones/${slug}`)} />

      {page.intro && <Intro intro={page.intro} locale={locale} />}
      {page.incluye && <Includes data={page.incluye} />}
      {page.problemas && <Problems data={page.problemas} />}

      <Section>
        <SectionHead h2={main.h2} />
        <MainBlock block={main} locale={locale} m={m} />
      </Section>

      {second && (
        <Section>
          <SectionHead h2={second.h2} size="h3" />
          <MainBlock block={second} locale={locale} m={m} />
        </Section>
      )}

      <VoiceBoost locale={locale} data={page.voice} />
      <Closing h2={page.cierre.h2} text={page.cierre.texto} cta={page.cierre.cta} href={href(locale, page.cierre.destino)} />
      <Plans locale={locale} planes={m.voice.planes} />
      <Footer locale={locale} m={m} qr={qr} />
    </>
  );
}
