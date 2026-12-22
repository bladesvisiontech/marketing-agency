import { Resend } from "resend";
import { FROM_EMAIL, TO_EMAIL, isEmail, rowsHtml, wrapHtml } from "@/lib/email";
import { clip, guard } from "@/lib/guard";

/** Lead del formulario de /contacto → correo a ventas (responder va directo al cliente) */
export async function POST(request: Request) {
  try {
    const g = await guard(request, { name: "contact", max: 5 });
    if ("error" in g) return g.error;
    const b = g.body;

    // Campo trampa: invisible para personas, los bots lo llenan. Fingimos éxito.
    if (clip(b.website, 200)) return Response.json({ ok: true });

    const nombre = clip(b.nombre, 120);
    const empresa = clip(b.empresa, 160);
    const mensaje = clip(b.mensaje, 5000);
    const email = clip(b.email, 200);
    if (!nombre || !empresa || !mensaje || !isEmail(email)) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }
    const f = (k: string, max = 120) => clip(b[k], max);

    const resend = new Resend(process.env.RESEND_API_KEY);
    const subject = `Nuevo lead — ${(f("necesidad") || f("industria") || "Contacto").slice(0, 60)} · ${nombre.slice(0, 60)}`.replace(/[\r\n]+/g, " ");
    const html = wrapHtml("Nuevo lead desde el sitio web", rowsHtml([
      ["Nombre", nombre],
      ["Empresa", empresa],
      ["Email", email],
      ["Teléfono", f("telefono", 40)],
      ["Industria", f("industria")],
      ["¿Qué necesita?", f("necesidad")],
      ["Plan de interés", f("plan")],
      ["Presupuesto", f("presupuesto")],
      ["Mensaje", mensaje],
      ["Consentimiento SMS/WhatsApp", b.sms === "si" ? `Sí — ${new Date().toISOString()}` : "No"],
      ["Idioma", f("locale", 5)],
    ]));
    const { error } = await resend.emails.send({ from: FROM_EMAIL, to: TO_EMAIL, replyTo: email, subject, html });
    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: "Failed to send email" }, { status: 500 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
