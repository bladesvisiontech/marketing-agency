// Imagen para compartir (Open Graph / Twitter) de todo el sitio, por idioma.
import { ImageResponse } from "next/og";
import { getMessages, isValidLocale, type Locale } from "@/lib/i18n";

export const alt = "Inmotion Voice";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const h = getMessages(locale).home.hero;
  const note = h.nota.replace(/\s*·\s*/g, "  ·  ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#ffffff",
          background: "radial-gradient(circle at 78% 30%, #5b3fd0 0%, #1b1450 38%, #0a0a0b 75%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="52" height="54" viewBox="3 3 40 42">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1b4fd8" />
                <stop offset="1" stopColor="#9b27f9" />
              </linearGradient>
            </defs>
            <rect fill="url(#g)" x="16.2" y="4.8" width="7.5" height="20" transform="translate(-4.6 10.7) rotate(-27.2)" />
            <rect fill="url(#g)" x="29.7" y="18.4" width="7.5" height="20" transform="translate(-7 45.4) rotate(-63.2)" />
            <rect fill="url(#g)" x="21.5" y="12.8" width="20" height="7.5" transform="translate(-2.5 27.2) rotate(-45.2)" />
            <polygon fill="#97c121" points="23.8 20.1 4.1 23.3 5.3 30.7 19.9 28.3 17.6 43 25 44.2 28.1 24.4 29 19.4 23.8 20.1" />
          </svg>
          <div style={{ fontSize: 40, letterSpacing: -1 }}>inmotion</div>
          <div style={{ marginLeft: 12, fontSize: 22, padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.12)" }}>Voice</div>
        </div>
        <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -3, maxWidth: 900 }}>{h.h1}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#ceced7" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#97c121" }} />
          {note}
        </div>
      </div>
    ),
    size,
  );
}
