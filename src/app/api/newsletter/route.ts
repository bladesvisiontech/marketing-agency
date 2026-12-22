import { Resend } from "resend";
import { FROM_EMAIL, TO_EMAIL, isEmail, rowsHtml, wrapHtml } from "@/lib/email";
import { clip, guard } from "@/lib/guard";

/**
 * Suscripción al newsletter del footer. Por ahora avisa por correo a ventas.
 * TODO: guardar en una audiencia de Resend cuando exista el newsletter.
 */
export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const g = await guard(request, { name: "newsletter", max: 3, maxBytes: 2_000 });
    if ("error" in g) return g.error;
    if (clip(g.body.website, 200)) return Response.json({ ok: true });
    const email = clip(g.body.email, 200);
    const locale = clip(g.body.locale, 5);
    if (!isEmail(email)) return Response.json({ error: "Invalid email" }, { status: 400 });
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject: "Nueva suscripción al newsletter",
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
