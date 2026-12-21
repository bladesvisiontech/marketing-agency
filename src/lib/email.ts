// Utilidades para los correos internos (leads, suscripciones).

/** Escapa texto del usuario antes de meterlo en el HTML del correo */
export const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const TO_EMAIL = "inmotionteam01@gmail.com";
export const FROM_EMAIL = "Inmotion <info@inmotionteam.com>";

export const isEmail = (v: unknown) => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length < 200;

/** Tabla simple de campo → valor para el cuerpo del correo */
export function rowsHtml(rows: [string, unknown][]) {
  return rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #222;color:#8a8d99;font-size:12px;width:140px;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #222;color:#fff;font-size:14px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
}

export function wrapHtml(title: string, body: string) {
  return `<div style="font-family:Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0b;color:#fff;padding:32px;border-radius:16px">
<img src="https://www.inmotionteam.com/inmotion-logo.png" alt="Inmotion" height="28" style="height:28px" />
<h2 style="font-size:18px;font-weight:500;margin:24px 0 16px">${esc(title)}</h2>
<table style="width:100%;border-collapse:collapse">${body}</table>
<p style="margin-top:28px;font-size:11px;color:#555">inmotionteam.com</p></div>`;
}
