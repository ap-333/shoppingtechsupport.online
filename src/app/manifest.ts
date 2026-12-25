import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: businessConfig.brandName,
    short_name: businessConfig.brandName,
    description: businessConfig.tagline,
    lang: "en-US",
    start_url: "/",
    display: "browser",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
