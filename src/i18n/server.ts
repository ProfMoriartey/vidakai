import { notFound } from "next/navigation";
import { isLocale } from "./config";
import { getDictionary } from "./dictionaries";
import { buildI18n } from "./i18n";

/** For server components and metadata: the language from the [locale] segment. Unknown languages are a 404. */
export async function getI18n(params: Promise<{ locale: string }> | { locale: string }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildI18n(locale, getDictionary(locale));
}
