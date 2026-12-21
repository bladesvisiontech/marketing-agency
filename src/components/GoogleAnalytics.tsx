import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

/** Etiqueta de Google Analytics 4. No renderiza nada mientras no haya ID. */
export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
try { if (localStorage.getItem('im-cookies') === 'essential') window['ga-disable-${GA_MEASUREMENT_ID}'] = true; } catch (e) {}
window.addEventListener('analytics-off', function () { window['ga-disable-${GA_MEASUREMENT_ID}'] = true; });
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
