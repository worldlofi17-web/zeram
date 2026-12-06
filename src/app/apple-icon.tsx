import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          backgroundColor: "#0B0D0F",
          border: "2px solid #242A32",
          color: "#F3F5F7",
          fontFamily: "sans-serif",
        }}
      >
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
        <div
          style={{
            width: "64px",
            height: "4px",
            backgroundColor: "#5EEAD4",
            borderRadius: "2px",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
