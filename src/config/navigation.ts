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

/** Every public page, used by the sitemap. */
export const allRoutes = [
  "/",
  "/about",
  "/services",
  "/helpdesk",
  "/technical-assistance",
  "/faq",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/advertiser-disclosure",
  "/do-not-sell",
] as const;
