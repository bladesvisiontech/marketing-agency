import { Resend } from "resend";
import { FROM_EMAIL, TO_EMAIL, isEmail, rowsHtml, wrapHtml } from "@/lib/email";


/**
 * Suscripción al newsletter del footer. Por ahora avisa por correo a ventas.
 * TODO: guardar en una audiencia de Resend cuando exista el newsletter.
 */
export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { email, locale } = (await request.json()) ?? {};
    if (!isEmail(email)) return Response.json({ error: "Invalid email" }, { status: 400 });
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject: `Nueva suscripción al newsletter · ${email}`,
      html: wrapHtml("Nueva suscripción al newsletter", rowsHtml([["Email", email], ["Idioma", locale]])),
    });
    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: "Failed" }, { status: 500 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Newsletter API error:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
