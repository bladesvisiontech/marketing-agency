import es from "@/messages/es.json";
import en from "@/messages/en.json";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Todo el copy del sitio. El español es la fuente; en.json tiene la misma forma. */
export type Messages = typeof es;

export function getMessages(locale: Locale): Messages {
  return (locale === "es" ? es : en) as Messages;
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
