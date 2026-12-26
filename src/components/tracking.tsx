"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { contactConversion, googleTagId } from "@/config/tracking";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => boolean;
  }
}

const setup = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  function gtag_report_conversion(url) {
    var callback = function () {
      if (typeof(url) != 'undefined') {
        window.location = url;
      }
    };
    gtag('event', 'conversion', {
        'send_to': '${contactConversion}',
        'event_callback': callback
    });
    return false;
  }
`;

/** Loads the Google tag, but only after the visitor accepts. */
export function Tracking() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => "denied" as const,
  );

  useEffect(() => {
    if (consent !== "granted") return;
    // No address is passed on purpose: the link dials by itself, so a blocked
    // or slow Google tag can never stop the call from starting.
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.('a[href^="tel:"]')) window.gtag_report_conversion?.();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  if (consent === null) return <ConsentBanner />;
  if (consent !== "granted") return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${googleTagId}`}
      />
      <Script id="google-tag" dangerouslySetInnerHTML={{ __html: setup }} />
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
        May we use Google advertising cookies to measure visits from our ads?
        The site works the same either way.{" "}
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
