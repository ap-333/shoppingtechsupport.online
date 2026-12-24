import { businessConfig } from "@/config/business";

export type FaqItem = { question: string; answer: string; featured?: boolean };

export const faqItems: FaqItem[] = [
  {
    question: "What is Shopping Tech Support?",
    answer:
      "Shopping Tech Support is an independent assistance service. We offer general guidance on navigating online shopping accounts, finding order and delivery information, and working through common technical problems. We are not a store, marketplace, payment processor or shipping company.",
    featured: true,
  },
  {
    question: "Is Shopping Tech Support an official retailer support department?",
    answer:
      "No. We are independent, and we are not affiliated with, endorsed by or connected to any retailer, marketplace, payment provider or shipping company. If you need a platform's own customer service, use the contact details on that platform's website or app.",
    featured: true,
  },
  {
    question: "Can you help me navigate an online shopping account?",
    answer:
      "Yes, with general guidance. You stay signed in on your own device and tell us what you see, and we suggest where the section you need is likely to be. We don't sign in to the account or make changes in it.",
  },
  {
    question: "Can you access my shopping account?",
    answer:
      "No. We have no access to accounts on any shopping platform, and we can't look up your details. You remain in control of your account the whole time.",
    featured: true,
  },
  {
    question: "Can you cancel or modify my order?",
    answer:
      "No. Only the platform or seller that took the order can change or cancel it. We can explain where order options are commonly found, so you can check whether that choice is available to you.",
    featured: true,
  },
  {
    question: "Can you issue refunds?",
    answer:
      "No. We can't issue refunds, approve returns or influence a refund decision. Those requests go to the seller or platform you bought from. We can help you find where return information is usually shown.",
  },
  {
    question: "Can you help me understand delivery information?",
    answer:
      "Yes. We can explain what common tracking statuses usually mean and help you find the tracking page. We can't see beyond what tracking shows you, and we can't change a delivery date, address or route.",
    featured: true,
  },
  {
    question: "Can you help with website loading problems?",
    answer:
      "Often, if the cause is on your side, such as an outdated browser, stored site data or an unstable connection. We suggest basic checks you carry out yourself. If a platform's own website is down, only that platform can fix it.",
  },
  {
    question: "Do I need to share my password?",
    answer:
      "No, never. Please don't share passwords, one-time passcodes, full card numbers or other sign-in details with us, by phone or in a message. We don't need them to give general guidance.",
    featured: true,
  },
  {
    question: "How do I contact your assistance team?",
    answer:
      `Call ${businessConfig.phoneDisplay}. It helps to have the page you're asking about open in front of you, so you can describe what you see. Availability may vary.`,
  },
  {
    question: "What if I need an official account resolution?",
    answer:
      "Contact the platform directly. Account-specific changes, refunds, payment issues and order modifications can only be handled by the company that holds your account. Open its website or app yourself and use the help section there, rather than a link from an unexpected message.",
  },
  {
    question: "Are your services available for every shopping platform?",
    answer:
      "Our guidance is general, so much of it applies to many online shopping websites. We may not be familiar with every platform or feature, and layouts change. If we can't help with your question, the platform's own support is the best place to ask.",
  },
];
