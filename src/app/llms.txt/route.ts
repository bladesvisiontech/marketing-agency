// /llms.txt: resumen en texto plano para asistentes de IA (GEO). Se arma desde los mensajes,
// así precios, industrias y preguntas frecuentes quedan siempre iguales a los del sitio.
import { getMessages } from "@/lib/i18n";
import { INDUSTRY_SLUGS, SOLUTION_SLUGS } from "@/lib/routes";
import { abs, CONTACT, PRODUCT_NAME } from "@/lib/seo";

export const dynamic = "force-static";

const clean = (s: string) => s.replace(/[▶]/g, "").replace(/\s+/g, " ").trim();
const known = (s: string) => !/\[[^\]]+\]/.test(s);

export function GET() {
  const en = getMessages("en");
  const es = getMessages("es");
  const v = en.voice;
  const ind = en.industrias_data as Record<string, { nombre: string; seo: { description: string } }>;

  const lines = [
    `# Inmotion — ${PRODUCT_NAME}`,
    "",
    `> ${clean(en.home.seo.description)}`,
    "",
    `${PRODUCT_NAME} ("Meet your new best employee") is a bilingual (English and Spanish) AI receptionist for small and midsize businesses in the United States. It answers every call 24/7, books appointments, takes orders, qualifies leads, transfers urgent calls to a person, sends SMS/WhatsApp confirmations and sends a summary of every call. Businesses keep their current phone number. Every call is logged in a CRM: Inmotion Voice includes Inmotion's own CRM (contacts, recordings, transcripts, summaries, appointments and follow-ups), or Inmotion integrates it with the CRM the business already uses (HubSpot, Salesforce, GoHighLevel, Zoho, Pipedrive and others). Inmotion also builds websites, custom software, branding and digital marketing.`,
    "",
    "## Contact",
    `- Based in ${CONTACT.city}, Texas, USA. Serves businesses across the United States, in English and Spanish.`,
    `- Email: ${CONTACT.email}`,
    `- Phone: ${CONTACT.telephone}`,
    `- Book a demo: ${abs("en", "/contacto")}`,
    "",
    "## Pricing (USD, monthly, no long contracts)",
    ...v.planes.items.map((p) => `- ${p.nombre}: ${clean(p.precio)}${p.periodo} — ${clean(p.setup)}. ${p.incluye.filter(known).join("; ")}.`),
    "",
    "## Key pages",
    `- [${PRODUCT_NAME}](${abs("en", "/inmotion-voice")}): product, real call recordings, plans and ROI calculator`,
    `- [Plans and pricing](${abs("en", "/inmotion-voice")}#planes)`,
    `- [Industries](${abs("en", "/industrias")})`,
    `- [Contact / book a demo](${abs("en", "/contacto")})`,
    `- [Spanish version / Versión en español](${abs("es", "/")})`,
    "",
    "## Industries",
    ...INDUSTRY_SLUGS.map((s) => `- [${ind[s].nombre}](${abs("en", `/industrias/${s}`)}): ${ind[s].seo.description}`),
    "",
    "## Other services",
    ...SOLUTION_SLUGS.map((s, i) => {
      const item = en.megamenu.soluciones.items[i];
      return `- [${item.titulo}](${abs("en", `/soluciones/${s}`)}): ${item.descripcion}`;
    }),
    "",
    "## FAQ",
    ...en.faq.items.filter((q) => known(q.pregunta + q.respuesta)).flatMap((q) => [`### ${q.pregunta}`, q.respuesta, ""]),
    "## En español",
    `${clean(es.home.seo.description)} Planes desde USD 450 al mes. ${abs("es", "/inmotion-voice")}`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
