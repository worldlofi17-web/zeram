import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          backgroundColor: "#0B0D0F",
          borderRadius: "6px",
          border: "1px solid #242A32",
          color: "#F3F5F7",
          fontFamily: "sans-serif",
          fontWeight: 700,
          fontSize: "19px",
          letterSpacing: "-0.02em",
          position: "relative",
        }}
      >
        <span>Z</span>
        <div
          style={{
            position: "absolute",
            bottom: "3px",
            width: "14px",
            height: "2px",
            backgroundColor: "#5EEAD4",
            borderRadius: "1px",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
