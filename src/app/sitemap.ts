import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
import { allRoutes } from "@/config/navigation";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((route) => ({
    url: `${businessConfig.website}${route === "/" ? "" : route}/`,
  }));
}
