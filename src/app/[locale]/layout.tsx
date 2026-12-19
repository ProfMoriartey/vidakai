import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic, Instrument_Serif, Noto_Naskh_Arabic, Ruwudu } from "next/font/google";
import Header from "~/components/site/Header";
import SiteFooter from "~/components/site/SiteFooter";
import ContactPanel from "~/components/site/ContactPanel";
import SiteEffects from "~/components/motion/SiteEffects";
import { site } from "~/data/site";
import { languageAlternates, localeInfo, locales, localePath } from "~/i18n/config";
import { I18nProvider } from "~/i18n/context";
import { getI18n } from "~/i18n/server";

// latin-ext carries the Turkish letters (ğ, ş, İ).
const serif = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-instrument", display: "swap" });
const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-geist-mono", display: "swap" });
// Arabic: Ruwudu for big headings (an editorial display face, the Arabic partner of Instrument Serif),
// Noto Naskh Arabic for smaller serif text, IBM Plex Sans Arabic for text and labels. Only Arabic pages get them (see fontClasses below);
// in each stack the Latin font comes first, so names like Winbrella keep their Latin design.
const arabicDisplay = Ruwudu({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-ruwudu", display: "swap", preload: false });
const arabicSerif = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: "400", variable: "--font-naskh", display: "swap", preload: false });
const arabicText = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500"], variable: "--font-plex-arabic", display: "swap", preload: false });

const fontClasses = (locale: string) =>
  [serif.variable, sans.variable, mono.variable, ...(locale === "ar" ? [arabicDisplay.variable, arabicSerif.variable, arabicText.variable] : [])].join(" ");

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const title = `${site.name} · ${t.meta.title}`;
  const description = t.meta.description;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s · ${site.name}` },
    description,
    applicationName: site.name,
    alternates: { canonical: localePath(locale, "/"), languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      locale: localeInfo[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].og),
      url: localePath(locale, "/"),
      siteName: site.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#b8b4ae",
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode } & Props>) {
  const { locale, t } = await getI18n(params);
  return (
    <html
      lang={locale}
      dir={localeInfo[locale].dir}
      suppressHydrationWarning
      className={fontClasses(locale)}
    >
      <body>
        {/* Keyed by language: switching remounts everything, so text set by animations starts fresh. */}
        <I18nProvider key={locale} locale={locale} t={t}>
          <a href="#main" className="skip-link">
            {t.common.skip}
          </a>
          <Header />
          <main id="main">{children}</main>
          <SiteFooter />
          <ContactPanel />
          <SiteEffects />
        </I18nProvider>
      </body>
    </html>
  );
}
