/**
 * Single source of truth for business facts used across the site.
 *
 * Any value set to `null` has not been supplied. The site renders a visible
 * "to be confirmed" marker for it, and `npm run check:launch` lists it.
 * Fill these in with confirmed facts only. Never guess.
 */
const parentCompany = "CHOWDHURY CONSULTANTS LLC";

const address = {
  street: "16811 Gothic Dr",
  city: "Jamaica",
  state: "NY",
  zip: "11432-2043",
} as const;

export const businessConfig = {
  brandName: "Shopping Tech Support",
  parentCompany,
  address,
  addressLine: `${address.street}, ${address.city}, ${address.state} ${address.zip}`,
  website: "https://shoppingtechsupport.online",
  phoneDisplay: "(888) 417-5238",
  phoneTel: "+18884175238",
  market: "United States",
  independentService: true,
  tagline:
    "Your Independent Helpdesk for Online Shopping and Account Assistance.",
} as const;

export type PendingField = { label: string; value: string | null };

/** Legal and operational details that must be confirmed before launch. */
export const legalDetails = {
  legalEntity: {
    label: "Registered legal entity name and type",
    value: parentCompany,
  },
  postalAddress: { label: "Business postal address", value: businessConfig.addressLine },
  privacyContact: { label: "Privacy request email", value: null },
  governingLaw: {
    label: "Governing law",
    value:
      "The laws of the State of New York apply to these terms and to your use of this website and service, without regard to its conflict of law rules.",
  },
  effectiveDate: { label: "Policy effective date", value: null },
  serviceFees: {
    label: "Whether assistance is free or paid, with any prices and refund terms",
    value: null,
  },
  callHandling: {
    label: "Whether calls are recorded or transcribed, and by whom",
    value: null,
  },
  callRetention: {
    label: "How long call records are kept",
    value: null,
  },
  dataSharing: {
    label: "Service providers and partners that receive personal information",
    value: null,
  },
  compensation: {
    label: "Any referral, affiliate or lead compensation received",
    value: null,
  },
} satisfies Record<string, PendingField>;

/** True once every detail above has been supplied. */
export const legalReady = Object.values<PendingField>(legalDetails).every(
  ({ value }) => Boolean(value),
);

export type LegalField = keyof typeof legalDetails;

export const telHref = `tel:${businessConfig.phoneTel}`;

export const footerDisclosure =
  "Shopping Tech Support is an independent assistance service. We are not affiliated with, endorsed by, or officially connected to third-party retailers, marketplaces, payment providers, or shipping companies. We provide general guidance and assistance only. Customers may need to contact the relevant service provider directly for account-specific transactions and resolutions.";
