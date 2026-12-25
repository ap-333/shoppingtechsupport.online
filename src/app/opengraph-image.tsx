import { ImageResponse } from "next/og";
import { logoShapes } from "@/components/logo";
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
          <svg width="84" height="84" viewBox="0 0 64 64" fill="none">
            <path d={logoShapes.handle} stroke="#FFCC00" strokeWidth="4.5" />
            <path d={logoShapes.bag} fill="#FFCC00" />
            <path d={logoShapes.band} stroke="#000000" strokeWidth="4" />
            <path d={logoShapes.cups} fill="#000000" />
            <path d={logoShapes.boom} stroke="#000000" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="32" cy="50.5" r="3.6" fill="#000000" />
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
