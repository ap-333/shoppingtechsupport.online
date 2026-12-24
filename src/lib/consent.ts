export type Consent = "granted" | "denied" | null;

const KEY = "sts-tracking-consent";
const EVENT = "sts-consent-change";

/** Global Privacy Control: a browser-level opt-out we always honor. */
export function hasPrivacySignal(): boolean {
  return (
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

export function readConsent(): Consent {
  if (hasPrivacySignal()) return "denied";
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: "granted" | "denied") {
  const previous = readConsent();
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Storage is blocked: nothing is saved, so tracking stays off.
  }
  // Tags already on the page can't be unloaded, so start clean.
  if (previous === "granted" && value === "denied") window.location.reload();
  else window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
