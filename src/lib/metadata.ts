import type { Metadata } from "next";
import { businessConfig } from "@/config/business";

const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${businessConfig.brandName}: independent online shopping assistance`,
};

/** Builds unique, consistent metadata with a canonical URL for each page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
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
