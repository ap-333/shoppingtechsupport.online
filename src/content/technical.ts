export type TechnicalGuide = {
  id: string;
  title: string;
  intro: string;
  steps: string[];
  limit: string;
};

export const technicalGuides: TechnicalGuide[] = [
  {
    id: "website-loading",
    title: "Website loading difficulties",
    intro:
      "When a page stays blank or never finishes loading, first work out whether the trouble is the website, your browser or your connection.",
    steps: [
      "Refresh the page once and give it a little time.",
      "Open a different website to see whether it loads.",
      "Open the shopping page in a second browser or on another device.",
      "If only one browser has trouble, clear the stored data for that one website and reload.",
    ],
    limit:
      "If the page fails on every device and connection, the platform itself may be having a problem that only it can fix.",
  },
  {
    id: "browser-compatibility",
    title: "Browser compatibility",
    intro:
      "Shopping websites are built for recent browsers. An older version may show missing images, overlapping text or a checkout that won't continue.",
    steps: [
      "Open your browser's menu and look for “About” or “Help” to check for updates.",
      "Install updates only from the browser's own menu or your device's app store.",
      "Close and reopen the browser after updating.",
      "If your device can't run a current version, try another device you trust.",
    ],
    limit:
      "Ignore pop-ups on websites that tell you to download an update. Real browser updates don't arrive that way.",
  },
  {
    id: "navigation-problems",
    title: "Navigation problems",
    intro:
      "Menus that won't open and links that lead nowhere often have a simple cause, such as a hidden notice covering the page.",
    steps: [
      "Look for a pop-up or cookie notice that needs an answer before the page responds.",
      "Set the browser zoom back to 100 percent in case part of the menu is off screen.",
      "Use the website's search box if you can't find a page through the menu.",
      "Return to the homepage and start again if a saved link no longer works.",
    ],
    limit:
      "Platforms move things around. If a feature has been removed, its help pages are the best place to confirm it.",
  },
  {
    id: "device-accessibility",
    title: "Device accessibility settings",
    intro:
      "Your phone, tablet or computer already includes tools that can make shopping pages easier to see, hear and use.",
    steps: [
      "Open your device's settings and find the accessibility section.",
      "Try larger text, bolder text or higher contrast, one change at a time.",
      "Turn on the magnifier or screen reader if you'd like page content enlarged or spoken.",
      "Return to the shopping page and check that you can still reach every button.",
    ],
    limit:
      "Some websites don't adapt well to these settings. You can report that through the website's accessibility page.",
  },
  {
    id: "interface-usability",
    title: "Shopping interface usability",
    intro:
      "Filters, size selectors and multi-step forms can be confusing. When a page won't let you continue, it's usually waiting for something.",
    steps: [
      "Look for fields marked as required, or messages in a contrasting color.",
      "Check that you've chosen a size, color or quantity where the page asks for one.",
      "Clear all filters if a search shows no results.",
      "Before you submit a payment page again, check your order history so you don't order twice.",
    ],
    limit:
      "We can explain what a page is asking for, but you make each selection and enter your own details.",
  },
  {
    id: "connectivity-checks",
    title: "Basic connectivity checks",
    intro:
      "Slow or half-loaded pages can come from an unstable connection, even when other apps seem fine.",
    steps: [
      "Check that Wi-Fi or mobile data is on and that airplane mode is off.",
      "Move closer to your router, or switch between Wi-Fi and mobile data to compare.",
      "Restart your router by unplugging it, waiting about 30 seconds and plugging it back in.",
      "Wait until you're on a network you trust before you enter payment details.",
    ],
    limit:
      "If your connection drops across every website, your internet provider is the right place to get help.",
  },
];
