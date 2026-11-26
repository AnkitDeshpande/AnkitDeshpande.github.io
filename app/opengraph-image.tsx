import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#15181b",
          backgroundImage: "radial-gradient(circle at 85% 30%, rgba(247,119,15,0.35), transparent 42%)",
          padding: "72px",
          color: "#eef1f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #ffa65c, #f7770f)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            AD
          </div>
          <div style={{ display: "flex", fontSize: "24px", letterSpacing: "4px", textTransform: "uppercase" }}>
            Ankit Deshpande
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <div style={{ display: "flex", fontSize: "78px", lineHeight: 1.02, letterSpacing: "-3px", fontWeight: 700 }}>
            Systems that stay calm under pressure.
          </div>
          <div style={{ display: "flex", marginTop: "28px", fontSize: "28px", color: "#a2a9af" }}>
            Java · Spring Boot · Cloud-native architecture
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "22px", color: "#868e94" }}>
          <div style={{ width: "14px", height: "14px", borderRadius: "999px", backgroundColor: "#f7770f" }} />
          {siteConfig.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
