import type { HelpTopicId } from "./helpdesk";

export type Service = {
  id: string;
  icon: "account" | "order" | "delivery" | "technical" | "purchase" | "helpdesk";
  /** Card copy on the homepage. */
  cardTitle: string;
  cardText: string;
  /** Full copy on the services page. */
  title: string;
  summary: string;
  covers: string[];
  expect: string;
  outside: string[];
  /** Ids of helpdesk topics that answer common questions about it. */
  topics: HelpTopicId[];
};

export const services: Service[] = [
  {
    id: "account-navigation",
    icon: "account",
    cardTitle: "Shopping Account Navigation",
    cardText:
      "General guidance for navigating online shopping account interfaces and locating relevant sections.",
    title: "Shopping Account Navigation",
    summary:
      "Account menus vary from one shopping platform to the next. We help you understand how they are usually organized, so you can find the section you need on your own screen.",
    covers: [
      "Where profile, address and notification settings are commonly kept",
      "The difference between account settings, order pages and help pages",
      "Finding a platform's own sign-in help when you can't get in",
    ],
    expect:
      "You stay signed in on your own device and describe what you see. We suggest where to look next.",
    outside: [
      "Signing in to your account or viewing it for you",
      "Recovering passwords or getting around sign-in checks",
      "Changing account details on your behalf",
    ],
    topics: ["find-account-settings", "cannot-sign-in", "update-address"],
  },
  {
    id: "order-information",
    icon: "order",
    cardTitle: "Order Information Assistance",
    cardText:
      "Guidance on understanding order details and locating available purchase information.",
    title: "Order Information Guidance",
    summary:
      "Order numbers, item statuses and receipts can sit in several different places. We explain where order details may be displayed and what the common terms mean.",
    covers: [
      "Where to find order history, order numbers and receipts",
      "What common order statuses usually mean",
      "Using a confirmation email to locate an order",
    ],
    expect:
      "A plain explanation of what the page is showing you, and where the platform is likely to keep the rest.",
    outside: [
      "Looking up your order in a platform's systems",
      "Canceling, changing or replacing an order",
      "Issuing refunds or approving returns",
    ],
    topics: ["find-order-number", "order-status-meaning", "find-receipt"],
  },
  {
    id: "delivery-tracking",
    icon: "delivery",
    cardTitle: "Delivery Information Guidance",
    cardText:
      "Help navigating available delivery information and understanding common tracking interfaces.",
    title: "Delivery and Tracking Guidance",
    summary:
      "Tracking pages use short phrases that don't always explain themselves. We help you locate delivery information and understand common tracking statuses.",
    covers: [
      "Finding a tracking number and the page where it works",
      "What statuses such as “label created” or “in transit” commonly mean",
      "Working out whether the seller or the carrier is the right one to contact",
    ],
    expect:
      "Help reading the tracking information already available to you, and a sensible next step.",
    outside: [
      "Contacting a carrier as you, or redirecting a package",
      "Changing a delivery date or address",
      "Confirming a package's location beyond what tracking shows",
    ],
    topics: ["find-tracking", "tracking-status-meaning", "marked-delivered"],
  },
  {
    id: "technical-assistance",
    icon: "technical",
    cardTitle: "Technical Troubleshooting",
    cardText:
      "General guidance for common browser, website accessibility, and shopping-interface issues.",
    title: "Technical Assistance",
    summary:
      "Sometimes the trouble is the browser, not the store. We offer basic guidance for browser compatibility, website accessibility, page loading issues and common navigation difficulties.",
    covers: [
      "Pages that stay blank, load slowly or look broken",
      "Buttons, menus or forms that don't respond",
      "Making text larger and pages easier to read",
    ],
    expect:
      "Simple checks you carry out yourself, one at a time, using settings already on your device.",
    outside: [
      "Repairing devices or connecting to them remotely",
      "Fixing faults on a platform's own website or app",
      "Turning off security software or browser protections",
    ],
    topics: ["page-not-loading", "button-not-working", "larger-text"],
  },
  {
    id: "purchase-guidance",
    icon: "purchase",
    cardTitle: "Purchase Process Guidance",
    cardText:
      "Assistance understanding general online purchasing steps and common shopping workflows.",
    title: "Online Purchase Guidance",
    summary:
      "If you're new to buying online, or a checkout page isn't clear, we explain the usual steps from cart to confirmation and what each one asks for.",
    covers: [
      "How carts, checkout pages and confirmations usually work",
      "What to review before you place an order",
      "Where return and delivery terms are normally shown",
    ],
    expect:
      "A walkthrough of the general process. You make every choice and enter every detail yourself.",
    outside: [
      "Placing orders or processing payments",
      "Taking card numbers or changing billing information",
      "Recommending specific sellers or products",
    ],
    topics: ["checkout-steps", "return-policy", "check-website"],
  },
  {
    id: "general-helpdesk",
    icon: "helpdesk",
    cardTitle: "Digital Shopping Helpdesk",
    cardText:
      "A general assistance point for questions related to navigating digital shopping experiences.",
    title: "General Helpdesk Support",
    summary:
      "Not sure which kind of question you have? Start here. This is a central contact point for general online shopping and digital navigation questions.",
    covers: [
      "Questions that don't fit neatly into another category",
      "Working out who can actually resolve your issue",
      "Preparing what to say before you contact a platform",
    ],
    expect:
      "A straightforward answer about whether we can help, and where to go if we can't.",
    outside: [
      "Acting as a platform's official customer service",
      "Opening or escalating cases with a platform for you",
      "Guaranteeing how a platform will respond",
    ],
    topics: ["cannot-sign-in", "marked-delivered", "page-not-loading"],
  },
];

export const canHelp = [
  "General shopping account navigation",
  "Understanding order information interfaces",
  "Locating available delivery information",
  "Common website accessibility issues",
  "General online shopping guidance",
  "Basic browser troubleshooting",
];

export const cannotDo = [
  "Access or control third-party accounts",
  "Issue refunds or authorize returns",
  "Change or cancel purchases",
  "Process payments",
  "Control delivery services",
  "Guarantee retailer-side resolutions",
];
