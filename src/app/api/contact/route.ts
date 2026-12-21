import { Resend } from "resend";
import { FROM_EMAIL, TO_EMAIL, isEmail, rowsHtml, wrapHtml } from "@/lib/email";


/** Lead del formulario de /contacto → correo a ventas (responder va directo al cliente) */
export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const b = await request.json();
    const { nombre, email, empresa, mensaje } = b ?? {};
    if (!nombre || !empresa || !mensaje || !isEmail(email)) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }
    const subject = `Nuevo lead — ${String(b.necesidad || b.industria || "Contacto").slice(0, 60)} · ${String(nombre).slice(0, 60)}`;
    const html = wrapHtml("Nuevo lead desde el sitio web", rowsHtml([
      ["Nombre", nombre],
      ["Empresa", empresa],
      ["Email", email],
      ["Teléfono", b.telefono],
      ["Industria", b.industria],
      ["¿Qué necesita?", b.necesidad],
      ["Plan de interés", b.plan],
      ["Presupuesto", b.presupuesto],
      ["Mensaje", mensaje],
      ["Idioma", b.locale],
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
