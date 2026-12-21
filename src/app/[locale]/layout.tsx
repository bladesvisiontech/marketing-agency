import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Outfit } from "next/font/google";
import "@/app/globals.css";
import { getMessages, isValidLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { qrSvg } from "@/lib/qr";
import SmoothScroll from "@/components/site/SmoothScroll";
import Beam from "@/components/site/Beam";
import Loader from "@/components/site/Loader";
import Cursor from "@/components/site/Cursor";
import PillNav from "@/components/site/PillNav";
import WhatsAppPanel from "@/components/site/WhatsAppPanel";
import CookieBanner from "@/components/site/CookieBanner";
import FloatingAI from "@/components/site/FloatingAI";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import JsonLd from "@/components/JsonLd";
import { graph, organization, website } from "@/lib/schema";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["300", "400", "500"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: SITE_NAME, template: `%s` },
  formatDetection: { telephone: false },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const m = getMessages(locale as Locale);
  const whatsapp = m.home.cta_final.cta_secundario.destino;
  const qr = await qrSvg(whatsapp);

  return (
    <html lang={locale} className={outfit.variable} suppressHydrationWarning>
      <head>
        <script
          // Antes de pintar: si ya se vio la pantalla de carga en esta sesión, ocultarla
          dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('im-loaded'))document.documentElement.dataset.seen='1'}catch(e){}" }}
        />
        <JsonLd data={graph(organization(m), website(locale as Locale))} />
      </head>
      <body className="min-h-dvh text-fg">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-light focus:px-4 focus:py-2 focus:text-ink">
          {m.ui.ir_al_contenido}
        </a>
        <Beam />
        <Loader text={m.microcopy.carga} />
        <SmoothScroll />
        <PillNav locale={locale as Locale} header={m.header} megamenu={m.megamenu} ui={m.ui} />
        <main id="main">{children}</main>
        <WhatsAppPanel
          qr={qr}
          url={whatsapp}
          title={m.ui.whatsapp_titulo}
          text={m.ui.whatsapp_qr}
          open={m.ui.whatsapp_abrir}
          close={m.ui.cerrar}
        />
        <FloatingAI label={m.microcopy.boton_flotante} ui={m.ui} locale={locale as Locale} />
        <CookieBanner texts={m.microcopy.cookies} />
        <Cursor />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
