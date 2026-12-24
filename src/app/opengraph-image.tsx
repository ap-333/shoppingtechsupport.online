import { ImageResponse } from "next/og";
import { businessConfig } from "@/config/business";

export const alt = `${businessConfig.brandName}: independent online shopping assistance`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#000000",
          color: "#F5F7FA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 38 }}>
          <svg width="64" height="64" viewBox="0 0 36 36" fill="none">
            <path
              d="M7.5 13.5h21l1.6 15.2a2.6 2.6 0 0 1-2.6 2.8h-19a2.6 2.6 0 0 1-2.6-2.8z"
              stroke="#FFCC00"
              strokeWidth="2.2"
            />
            <path d="M12 19v-6.5a6 6 0 0 1 12 0V19" stroke="#39FF14" strokeWidth="2.2" />
            <circle cx="12" cy="20.5" r="2.6" fill="#39FF14" />
            <circle cx="24" cy="20.5" r="2.6" fill="#39FF14" />
          </svg>
          {businessConfig.brandName}
        </div>
        <div style={{ display: "flex", fontSize: 74, lineHeight: 1.1, letterSpacing: -2 }}>
          Independent help with online shopping and account navigation
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#A5ADB8" }}>
          Not affiliated with any retailer or marketplace.
        </div>
      </div>
    ),
    size,
  );
}
