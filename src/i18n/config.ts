// The site's languages. English lives at the root (/work), every other language under its
// own prefix (/tr/work, /ar/work). To add one: add it here with its direction, add its
// dictionary in ./dictionaries and register it in ./dictionaries/index.ts.

export const locales = ["en", "tr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeInfo: Record<Locale, { short: string; name: string; dir: "ltr" | "rtl"; og: string }> = {
  en: { short: "EN", name: "English", dir: "ltr", og: "en_US" },
  tr: { short: "TR", name: "Türkçe", dir: "ltr", og: "tr_TR" },
  ar: { short: "عربي", name: "العربية", dir: "rtl", og: "ar_AR" },
};

export const isLocale = (v: string | undefined): v is Locale => !!v && (locales as readonly string[]).includes(v);

/** A path in the given language: localePath("tr", "/work") is "/tr/work", localePath("tr", "/#process") is "/tr#process". */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The same page in another language, from the path in the address bar. */
export function switchLocalePath(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  const rest = isLocale(parts[1]) ? "/" + parts.slice(2).join("/") : pathname;
  return localePath(to, rest === "" ? "/" : rest);
}

/** hreflang links for a path, for metadata and the sitemap. */
export function languageAlternates(path: string, base = "") {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = base + localePath(l, path);
  out["x-default"] = base + localePath(defaultLocale, path);
  return out;
}
