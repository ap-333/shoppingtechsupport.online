import type { MetadataRoute } from "next";
import { legalReady } from "@/config/business";
import { allRoutes } from "@/config/navigation";
import { pageUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes
    .filter((route) => legalReady || !("legal" in route))
    .map(({ path, updated }) => ({ url: pageUrl(path), lastModified: updated }));
}
