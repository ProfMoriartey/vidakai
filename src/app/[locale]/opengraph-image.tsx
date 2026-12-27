import { ImageResponse } from "next/og";
import { MARK, MARK_VIEWBOX } from "~/components/site/Logo";
import { site } from "~/data/site";
import { defaultLocale, localeInfo, locales } from "~/i18n/config";
import { getDictionary } from "~/i18n/dictionaries";
import { getI18n } from "~/i18n/server";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

type Props = { params: Promise<{ locale: string }> };

export async function generateImageMetadata({ params }: Props) {
  const { t } = await getI18n(params);
  return [{ id: "card", alt: t.meta.ogAlt, size, contentType }];
}

export default async function Image({ params }: Props) {
  const { locale, t: own } = await getI18n(params);
  // The image renderer can't join Arabic letters or run right to left, so those pages share the English card.
  const t = localeInfo[locale].dir === "rtl" ? getDictionary(defaultLocale) : own;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#b8b4ae",
          color: "#6e1f13",
          padding: 72,
          border: "24px solid #b8b4ae",
          outline: "1px solid rgba(110,31,19,0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, color: "#6e1f13" }}>
          <svg width="84" height="72" viewBox={MARK_VIEWBOX}>
            {MARK.map((d) => (
              <path key={d} d={d} fill="#6e1f13" />
            ))}
          </svg>
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 400, lineHeight: 1, maxWidth: 1000, textTransform: "uppercase", fontFamily: "serif" }}>
          {t.meta.ogTitle}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 120, height: 4, background: "#2d6e7e" }} />
          <div style={{ fontSize: 28, color: "#6e1f13" }}>{t.meta.ogTagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
