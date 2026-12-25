import type { Metadata } from "next";
import { businessConfig, legalReady } from "@/config/business";

/** One description of a page, shared by its meta tags, breadcrumb and schema. */
export type PageInfo = {
  title: string;
  /** Use the title exactly as written, without the brand name after it. */
  exactTitle?: boolean;
  description: string;
  path: string;
  /** Short name used in the breadcrumb. */
  crumb: string;
  schemaType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** Kept out of search results until every legal detail is confirmed. */
  legal?: boolean;
};

const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${businessConfig.brandName}: independent online shopping assistance`,
};

/** Full address of a page. The site is served with trailing slashes. */
export const pageUrl = (path: string) =>
  `${businessConfig.website}${path === "/" ? "" : path}/`;

/** Builds unique, consistent metadata with a canonical URL for each page. */
export function pageMetadata({
  title,
  exactTitle = false,
  description,
  path,
  legal = false,
}: PageInfo): Metadata {
  return {
    title: exactTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(legal && !legalReady && { robots: { index: false, follow: true } }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: businessConfig.brandName,
      locale: "en_US",
      type: "website",
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
