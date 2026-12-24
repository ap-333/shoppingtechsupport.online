/**
 * Tracking integration points. Everything is off until a real ID is supplied
 * through environment variables (see .env.example). Values are inlined at
 * build time, so rebuild after changing them.
 */
export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  /**
   * Label of a Google Ads "Calls from a website" conversion action. Google
   * measures these from the connected call itself, not from a button click.
   */
  googleAdsCallLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL ?? "",
};

export const trackingEnabled = Boolean(
  trackingConfig.gtmId || trackingConfig.ga4Id || trackingConfig.googleAdsId,
);

export const callTrackingEnabled = Boolean(
  trackingConfig.googleAdsId && trackingConfig.googleAdsCallLabel,
);
