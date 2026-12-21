import Link from "next/link";
import { headers } from "next/headers";
import { getMessages, isValidLocale } from "@/lib/i18n";
import { Split } from "@/components/site/Text";

export default async function NotFound() {
  // El idioma sale de la URL pedida (el not-found no recibe params)
  const path = (await headers()).get("x-pathname") ?? "";
  const seg = path.split("/")[1] ?? "";
  const locale = isValidLocale(seg) ? seg : "en";
  const t = getMessages(locale).microcopy["404"];
  return (
    <section className="flex min-h-[100svh] flex-col justify-between px-[var(--gutter)] pb-[120px] pt-[calc(var(--gutter)+8px)]">
      <Split as="h1" text={t.titulo} className="t-display max-w-[12ch] text-fg" />
      <Link href={`/${locale}`} className="btn btn-light self-start">
        <span className="btn-label"><span>{t.cta}</span><span aria-hidden="true">{t.cta}</span></span>
      </Link>
    </section>
  );
}
