import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;

interface SocialCardOptions {
  eyebrow: string;
  headline: string;
  subcopy: string;
  footerLabel: string;
}

export function renderSocialCard({
  eyebrow,
  headline,
  subcopy,
  footerLabel,
}: SocialCardOptions): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0B0D0F",
          backgroundImage:
            "radial-gradient(circle at 82% 14%, rgba(94, 234, 212, 0.14), transparent 46%), linear-gradient(180deg, #0E1115 0%, #0B0D0F 100%)",
          color: "#F3F5F7",
          fontFamily: "sans-serif",
          border: "1px solid #242A32",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "10px",
                height: "28px",
                backgroundColor: "#5EEAD4",
                borderRadius: "2px",
              }}
            />
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#F3F5F7",
              }}
            >
              ZERAM
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(94, 234, 212, 0.28)",
              backgroundColor: "rgba(94, 234, 212, 0.08)",
              color: "#5EEAD4",
              fontSize: "16px",
              letterSpacing: "0.06em",
            }}
          >
            zeram.online
          </div>
        </div>

        {/* Core statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#5EEAD4",
            }}
          >
            {eyebrow}
          </span>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#F3F5F7",
            }}
          >
            {headline}
          </div>
          <div
            style={{
              fontSize: "25px",
              lineHeight: 1.45,
              color: "#B2BCC6",
              maxWidth: "860px",
            }}
          >
            {subcopy}
          </div>
        </div>

        {/* Footer rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #242A32",
            fontSize: "18px",
            color: "#85919E",
          }}
        >
          <span>Building intelligent software. Engineering the future.</span>
          <span style={{ color: "#B2BCC6" }}>{footerLabel}</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
