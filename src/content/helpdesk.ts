export const helpCategories = [
  { id: "account", label: "Account Navigation" },
  { id: "order", label: "Order Information" },
  { id: "delivery", label: "Delivery Information" },
  { id: "accessibility", label: "Website Accessibility" },
  { id: "browser", label: "Browser and Device Issues" },
  { id: "general", label: "General Shopping Questions" },
] as const;

export type HelpCategoryId = (typeof helpCategories)[number]["id"];

export type HelpTopic = {
  id: string;
  category: HelpCategoryId;
  title: string;
  steps: readonly string[];
  note?: string;
  /** Extra words people may search for that aren't in the text. */
  keywords: string;
};

export const helpTopics = [
  {
    id: "find-account-settings",
    category: "account",
    title: "Find your account settings",
    steps: [
      "Look at the top right of the page for your name, a person icon or the word “Account”.",
      "On a phone, open the menu button first. Account links are often at the top or bottom of that menu.",
      "Look for headings such as “Profile”, “Settings” or “Login and security”.",
    ],
    keywords: "profile menu preferences login",
  },
  {
    id: "cannot-sign-in",
    category: "account",
    title: "What to do when you can't sign in",
    steps: [
      "Check that you're on the platform's real website by typing its address yourself.",
      "Make sure you're using the email address or phone number you signed up with.",
      "Use the “Forgot password” link on the sign-in page and follow the platform's steps.",
      "If that doesn't work, contact the platform through its own help page.",
    ],
    note: "We can't reset passwords or get around sign-in checks. Never read a verification code out to anyone, including us.",
    keywords: "password locked login forgot reset code",
  },
  {
    id: "update-address",
    category: "account",
    title: "Find where saved addresses are kept",
    steps: [
      "Open your account page and look for “Addresses”, “Address book” or “Delivery preferences”.",
      "Check which address is marked as the default.",
      "Changing a saved address usually affects future orders only. An order already placed often keeps its original address.",
    ],
    keywords: "shipping change move default",
  },
  {
    id: "find-order-number",
    category: "order",
    title: "Find your order number",
    steps: [
      "Search your email for “order confirmation”. The number is often in the subject line or near the top.",
      "Or open the platform's website, sign in and look for “Orders” or “Purchase history”.",
      "If you checked out as a guest, look for an “Order lookup” or “Track order” link at the bottom of the page.",
    ],
    keywords: "confirmation receipt guest lookup history",
  },
  {
    id: "order-status-meaning",
    category: "order",
    title: "Understand common order statuses",
    steps: [
      "“Processing” or “Preparing” usually means the order was received but hasn't been sent.",
      "“Shipped” usually means the package has been handed over, or is about to be, and may have tracking.",
      "“Partially shipped” usually means your items are coming in more than one package.",
      "“On hold” or “Action needed” usually means the platform needs something from you. Open the order to see what.",
    ],
    note: "Each platform defines its own statuses, so check its help pages for the exact meaning.",
    keywords: "pending processing shipped hold partial",
  },
  {
    id: "find-receipt",
    category: "order",
    title: "Find a receipt or invoice",
    steps: [
      "Open the order from your order history.",
      "Look for “Invoice”, “View receipt” or “Print” near the order total.",
      "If there's nothing there, your confirmation email normally lists the items, date and amount.",
    ],
    keywords: "invoice proof purchase print",
  },
  {
    id: "find-tracking",
    category: "delivery",
    title: "Find your tracking number",
    steps: [
      "Look for a shipping email, which is usually separate from the order confirmation.",
      "Or open the order in your order history and look for “Track package”.",
      "If there's no number yet, the package may not have been sent.",
    ],
    note: "Unexpected texts or emails with a tracking link can be scams. Open the store's website yourself instead.",
    keywords: "track package shipping where",
  },
  {
    id: "tracking-status-meaning",
    category: "delivery",
    title: "Understand common tracking statuses",
    steps: [
      "“Label created” usually means the carrier is expecting the package but hasn't scanned it.",
      "“In transit” usually means it's moving through the carrier's network. Updates can pause for a day or more.",
      "“Out for delivery” usually means it's on a vehicle for delivery that day.",
      "“Exception” usually means something interrupted the delivery. Open the details to see why.",
    ],
    keywords: "transit label exception pending carrier",
  },
  {
    id: "marked-delivered",
    category: "delivery",
    title: "A package says delivered but you don't have it",
    steps: [
      "Check the tracking page for a delivery photo or a note about where it was left.",
      "Look around entrances, and ask people you live with and neighbors.",
      "Check that the delivery address on the order is correct.",
      "Contact the seller or carrier through its official website. Only they can look into it.",
    ],
    keywords: "missing lost stolen not arrived",
  },
  {
    id: "larger-text",
    category: "accessibility",
    title: "Make a shopping page easier to read",
    steps: [
      "On a computer, hold Ctrl (Windows) or Command (Mac) and press the plus key to zoom in. Press zero to go back.",
      "On a phone or tablet, open the device settings and look for text size under display or accessibility.",
      "Try your browser's reader view on long pages, if it offers one.",
    ],
    keywords: "zoom font size bigger small text vision",
  },
  {
    id: "keyboard-navigation",
    category: "accessibility",
    title: "Move around a page with the keyboard",
    steps: [
      "Press Tab to move forward through links and buttons, and Shift with Tab to move back.",
      "Press Enter to open a link, or Space to press a button.",
      "Press Escape to close many pop-up windows.",
    ],
    keywords: "tab mouse shortcut",
  },
  {
    id: "screen-reader",
    category: "accessibility",
    title: "Have a page read aloud",
    steps: [
      "Most computers, phones and tablets include a screen reader in their accessibility settings.",
      "Some browsers also have a “Read aloud” or “Listen to page” option in the menu.",
      "If a page doesn't work with a screen reader, look for an “Accessibility” link at the bottom of that website to report it.",
    ],
    keywords: "voice speech blind listen",
  },
  {
    id: "page-not-loading",
    category: "browser",
    title: "A shopping page won't load",
    steps: [
      "Refresh the page once.",
      "Open a different website. If that fails too, check your internet connection.",
      "Try the same page in another browser or on another device.",
      "If it fails everywhere, the website may be having trouble. Try again later.",
    ],
    keywords: "blank white slow down error",
  },
  {
    id: "button-not-working",
    category: "browser",
    title: "A button or menu doesn't respond",
    steps: [
      "Scroll through the page for a required field or an error message you may have missed.",
      "Refresh the page, then try again. On a payment page, check your order history first so you don't order twice.",
      "Check for a browser update.",
      "Try a private window. If it works there, stored data or an extension may be the cause.",
    ],
    keywords: "click stuck frozen checkout",
  },
  {
    id: "clear-site-data",
    category: "browser",
    title: "Clear stored data for one website",
    steps: [
      "Open the website, then select the icon beside its address at the top of the browser.",
      "Look for “Cookies and site data” or “Site settings”.",
      "Choose the option to delete data for that site, then reload the page.",
    ],
    note: "You'll be signed out of that website, and a guest cart may empty. Make sure you know your sign-in details first.",
    keywords: "cache cookies history browser",
  },
  {
    id: "checkout-steps",
    category: "general",
    title: "Know what to expect at checkout",
    steps: [
      "Review the cart: items, sizes, quantities and seller.",
      "Enter or choose a delivery address and a delivery option.",
      "Choose how to pay. Check that the address bar shows the website you meant to use.",
      "Read the final total, including shipping and tax, before you place the order.",
      "Save the confirmation page or email.",
    ],
    keywords: "cart buy pay first time purchase",
  },
  {
    id: "return-policy",
    category: "general",
    title: "Find a return policy",
    steps: [
      "Scroll to the bottom of the website and look for “Returns” or “Help”.",
      "Check the product page too, since some items have their own terms.",
      "Note the time limit and who pays for return shipping.",
    ],
    note: "Returns are decided by the seller. We can't approve one or issue a refund.",
    keywords: "refund exchange send back",
  },
  {
    id: "check-website",
    category: "general",
    title: "Check a shopping website before you buy",
    steps: [
      "Read the web address carefully for odd spellings or extra words.",
      "Look for contact details, a return policy and clear seller information.",
      "Be wary of prices far below everyone else's, and of sellers who ask for gift cards or wire transfers.",
      "Search for the website's name along with the word “complaint”.",
    ],
    keywords: "scam fake safe legit fraud",
  },
] as const satisfies readonly HelpTopic[];

export type HelpTopicId = (typeof helpTopics)[number]["id"];
