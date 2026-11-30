import { ImageResponse } from "next/og";
import { site } from "~/data/site";

export const alt = "Vidakai Studio: websites for your business, designed, built and launched";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
        <div style={{ display: "flex", fontSize: 32, color: "#6e1f13" }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 400, lineHeight: 1, maxWidth: 1000, textTransform: "uppercase", fontFamily: "serif" }}>
          Websites for your business, designed, built and launched
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 120, height: 4, background: "#2d6e7e" }} />
          <div style={{ fontSize: 28, color: "#6e1f13" }}>Design · Build · Hosting · Launch</div>
        </div>
      </div>
    ),
    size,
  );
}
