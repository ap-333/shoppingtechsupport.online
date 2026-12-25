export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/helpdesk", label: "Helpdesk" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  {
    title: "Quick links",
    links: mainNav,
  },
  {
    title: "Services",
    links: [
      { href: "/services#account-navigation", label: "Account navigation" },
      { href: "/services#order-information", label: "Order information" },
      { href: "/services#delivery-tracking", label: "Delivery and tracking" },
      { href: "/services#purchase-guidance", label: "Purchase guidance" },
      { href: "/technical-assistance", label: "Technical assistance" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms and Conditions" },
      { href: "/disclaimer", label: "Independent Service Disclaimer" },
      { href: "/advertiser-disclosure", label: "Advertiser Disclosure" },
      {
        href: "/do-not-sell",
        label: "Do Not Sell or Share My Personal Information",
      },
    ],
  },
] as const;

/**
 * Every public page, used by the sitemap. Change `updated` when the wording of
 * a page changes in a meaningful way, so search engines know to look again.
 */
export const allRoutes = [
  { path: "/", updated: "2026-12-25" },
  { path: "/about", updated: "2026-12-25" },
  { path: "/services", updated: "2026-12-25" },
  { path: "/helpdesk", updated: "2026-12-25" },
  { path: "/technical-assistance", updated: "2026-12-25" },
  { path: "/faq", updated: "2026-12-25" },
  { path: "/contact", updated: "2026-12-25" },
  { path: "/privacy-policy", updated: "2026-12-25", legal: true },
  { path: "/terms", updated: "2026-12-25", legal: true },
  { path: "/disclaimer", updated: "2026-12-25", legal: true },
  { path: "/advertiser-disclosure", updated: "2026-12-25", legal: true },
  { path: "/do-not-sell", updated: "2026-12-25", legal: true },
] satisfies { path: string; updated: string; legal?: boolean }[];
