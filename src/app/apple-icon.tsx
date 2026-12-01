import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          borderRadius: "42px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(56,189,248,0.42), rgba(16,185,129,0.16) 50%, #06090d 100%)",
          backgroundColor: "#06090d",
          border: "4px solid rgba(255,255,255,0.16)",
          color: "#f7f8fa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: "74px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          pvs
        </div>
        <div
          style={{
            width: "76px",
            height: "10px",
            borderRadius: "9999px",
            marginTop: "16px",
            background: "linear-gradient(90deg, #10b981, #38bdf8)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
