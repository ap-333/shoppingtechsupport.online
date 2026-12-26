/**
 * The site's only Google tag. It loads after a visitor accepts cookies.
 * Set it to an empty string to switch tracking off: the cookie banner goes
 * away and the privacy pages update to match.
 */
export const googleTagId: string = "AW-18430161458";

/** "Contact" conversion in Google Ads, reported when a phone link is tapped. */
export const contactConversion = `${googleTagId}/a33jCO3gtNUdELLkl9RE`;

export const trackingEnabled = googleTagId !== "";
