import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2447f0" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M10.5 9.5h4.2c4.1 0 6.8 2.6 6.8 6.5s-2.7 6.5-6.8 6.5h-4.2z" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="23.5" cy="9.5" r="2.4" fill="#90b6ff" />
        </svg>
      </div>
    ),
    size,
  );
}
