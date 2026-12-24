"use client";

import { useSyncExternalStore } from "react";
import {
  hasPrivacySignal,
  readConsent,
  subscribeConsent,
  writeConsent,
} from "@/lib/consent";

/** Per-browser switch for analytics and advertising tags. */
export function PrivacyChoice({ trackingActive }: { trackingActive: boolean }) {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  const signal = useSyncExternalStore(subscribeConsent, hasPrivacySignal, () => false);

  return (
    <div className="rounded-2xl border border-line bg-card p-6 text-ink">
      <p role="status" className="font-semibold">
        {signal
          ? "Your browser sends a Global Privacy Control signal, so advertising and analytics tags are off here."
          : consent === "denied"
            ? "You've opted out on this browser."
            : consent === "granted"
              ? "Advertising and analytics tags are allowed on this browser."
              : "You haven't made a choice on this browser yet. Tags stay off until you accept them."}
      </p>
      {!trackingActive && (
        <p className="mt-2 text-muted">
          No analytics or advertising tags are switched on for this website at
          present. You can still save your choice in case that changes.
        </p>
      )}
      {!signal && consent !== "denied" && (
        <button
          type="button"
          onClick={() => writeConsent("denied")}
          className="mt-5 min-h-12 rounded-xl border border-control px-5 font-semibold hover:border-ink"
        >
          Opt out on this browser
        </button>
      )}
    </div>
  );
}
