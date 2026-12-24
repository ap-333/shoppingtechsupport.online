"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { businessConfig } from "@/config/business";
import { callTrackingEnabled, trackingConfig } from "@/config/tracking";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const { gtmId, ga4Id, googleAdsId, googleAdsCallLabel } = trackingConfig;
const directTagId = ga4Id || googleAdsId;

/**
 * Loads tags only after the visitor accepts. Rendered by the layout only when
 * at least one tracking ID is configured.
 */
export function Tracking() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => "denied" as const,
  );

  useEffect(() => {
    if (consent !== "granted") return;
    // A tap on a phone link is only that. It is reported under its own name
    // and is deliberately not a conversion or a "call completed" event.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (!link) return;
      if (gtmId) window.dataLayer?.push({ event: "phone_link_click" });
      if (ga4Id)
        window.gtag?.("event", "phone_link_click", { send_to: ga4Id });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  if (consent === null) return <ConsentBanner />;
  if (consent !== "granted") return null;

  const setup = [
    "window.dataLayer=window.dataLayer||[];",
    "window.gtag=function(){dataLayer.push(arguments)};",
    "gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});",
    "gtag('js',new Date());",
    ga4Id && `gtag('config',${JSON.stringify(ga4Id)});`,
    googleAdsId && `gtag('config',${JSON.stringify(googleAdsId)});`,
    // Google swaps in a forwarding number and measures connected calls.
    callTrackingEnabled &&
      `gtag('config',${JSON.stringify(`${googleAdsId}/${googleAdsCallLabel}`)},{phone_conversion_number:${JSON.stringify(businessConfig.phoneDisplay)}});`,
    gtmId && "dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});",
  ]
    .filter(Boolean)
    .join("");

  return (
    <>
      <Script id="tracking-setup" dangerouslySetInnerHTML={{ __html: setup }} />
      {directTagId && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(directTagId)}`}
        />
      )}
      {gtmId && (
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
        />
      )}
    </>
  );
}

function ConsentBanner() {
  const button =
    "min-h-11 flex-1 rounded-lg border border-control px-4 font-semibold hover:border-ink sm:flex-none";
  return (
    <section
      aria-label="Privacy choices"
      className="fixed inset-x-3 bottom-[5.5rem] z-30 rounded-2xl border border-control bg-elevated p-5 text-[0.9375rem] leading-normal md:right-6 md:bottom-6 md:left-auto md:max-w-md"
    >
      <p>
        May we use analytics and advertising cookies to measure visits and calls
        from ads? The site works the same either way.{" "}
        <Link href="/privacy-policy#cookies" className="text-link">
          Read about cookies
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={button} onClick={() => writeConsent("denied")}>
          Decline
        </button>
        <button type="button" className={button} onClick={() => writeConsent("granted")}>
          Accept
        </button>
      </div>
    </section>
  );
}
