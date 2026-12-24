import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { MobileCallBar } from "@/components/mobile-call-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Tracking } from "@/components/tracking";
import { businessConfig } from "@/config/business";
import { trackingEnabled } from "@/config/tracking";
import "@/styles/globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.website),
  title: {
    default: businessConfig.brandName,
    template: `%s | ${businessConfig.brandName}`,
  },
  applicationName: businessConfig.brandName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

/** Only facts the business has supplied: no address, ratings or service area. */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${businessConfig.website}/#organization`,
  name: businessConfig.brandName,
  url: businessConfig.website,
  telephone: businessConfig.phoneTel,
  description:
    "Independent assistance service offering general guidance with online shopping navigation and common technical questions.",
  parentOrganization: {
    "@type": "Organization",
    name: businessConfig.parentCompany,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrumentSans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-ink px-4 py-3 font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
        {trackingEnabled && <Tracking />}
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
