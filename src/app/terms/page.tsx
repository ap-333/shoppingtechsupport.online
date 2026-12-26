import { LegalPage, PhoneLink, TextLink } from "@/components/legal-page";
import { PendingDetail } from "@/components/pending-detail";
import { businessConfig } from "@/config/business";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Terms and Conditions",
  description:
    "The terms for using the Shopping Tech Support website and independent phone assistance, including scope, limits and your responsibilities.",
  path: "/terms",
  crumb: "Terms and Conditions",
  legal: true,
};

export const metadata = pageMetadata(page);

export default function TermsPage() {
  return (
    <LegalPage page={page}
      title="Terms and Conditions"
      intro="These terms apply when you use this website or call our assistance line. Please read them before relying on our guidance."
      sections={[
        {
          id: "about-these-terms",
          title: "About these terms",
          body: (
            <>
              <p>
                {businessConfig.brandName} (“we”, “us”) operates this website.
                Our parent company is {businessConfig.parentCompany}. If you
                don&apos;t agree with these terms, please don&apos;t use the
                website or the service.
              </p>
              <p>
                Legal entity: <PendingDetail field="legalEntity" />
              </p>
            </>
          ),
        },
        {
          id: "service",
          title: "What we provide",
          body: (
            <p>
              We provide general guidance on navigating online shopping websites,
              understanding order and delivery information, and basic
              troubleshooting. Our guidance is educational. Availability may
              vary, and we may be unable to help with a particular platform,
              device or question.
            </p>
          ),
        },
        {
          id: "independence",
          title: "Our independence",
          body: (
            <p>
              We are not affiliated with, endorsed by or connected to any
              third-party retailer, marketplace, payment provider or shipping
              company. Our{" "}
              <TextLink href="/disclaimer">
                Independent Service Disclaimer
              </TextLink>{" "}
              explains this in full.
            </p>
          ),
        },
        {
          id: "limits",
          title: "What we don't do",
          body: (
            <ul>
              <li>Access, control or recover third-party accounts.</li>
              <li>Place, change or cancel purchases.</li>
              <li>Issue refunds or approve returns.</li>
              <li>Process payments for purchases or change billing details.</li>
              <li>Control deliveries, or guarantee what a platform will do.</li>
            </ul>
          ),
        },
        {
          id: "fees",
          title: "Fees",
          body: (
            <>
              <p>
                Pricing: <PendingDetail field="serviceFees" />
              </p>
              <p>
                Your phone provider may charge for calls under your own plan.
              </p>
            </>
          ),
        },
        {
          id: "responsibilities",
          title: "Your responsibilities",
          body: (
            <ul>
              <li>
                Don&apos;t share passwords, one-time passcodes, full payment card
                numbers or other sign-in details with us.
              </li>
              <li>
                Ask only about accounts and devices you&apos;re allowed to use.
              </li>
              <li>
                Decide for yourself whether a suggested step is right for you.
                You carry it out on your own device.
              </li>
              <li>
                Follow the terms of any platform you use, and contact that
                platform for account-specific matters.
              </li>
            </ul>
          ),
        },
        {
          id: "website-use",
          title: "Using this website",
          body: (
            <p>
              You may read and share these pages for personal use. Please
              don&apos;t interfere with the website or present its content as your
              own.
            </p>
          ),
        },
        {
          id: "no-guarantee",
          title: "No guaranteed result",
          body: (
            <p>
              Shopping platforms change their pages and policies without telling
              us, so our information may be incomplete or out of date. We
              don&apos;t guarantee that guidance will resolve your issue. To the
              extent the law allows, the website and service are provided as they
              are, and we aren&apos;t responsible for the actions of third-party
              platforms, sellers, payment providers or carriers. Nothing in these
              terms limits rights that can&apos;t be limited by law.
            </p>
          ),
        },
        {
          id: "privacy",
          title: "Privacy",
          body: (
            <p>
              Our <TextLink href="/privacy-policy">Privacy Policy</TextLink>{" "}
              explains how we handle personal information.
            </p>
          ),
        },
        {
          id: "new-york-consumer-law",
          title: "New York consumer protection",
          body: (
            <>
              <p>
                Our business address is in New York, and we are committed to
                following the state&apos;s consumer protection laws. These
                include:
              </p>
              <ul>
                <li>
                  <strong>General Business Law section 349,</strong> which
                  prohibits unfair, deceptive or abusive business practices.
                </li>
                <li>
                  <strong>General Business Law sections 350 and 350-a,</strong>{" "}
                  which prohibit false advertising.
                </li>
              </ul>
              <p>
                Nothing in these terms takes away a right you have under these
                laws. If you have a concern, please call us first so we can try
                to put it right. You can also file a complaint with the{" "}
                <a
                  href="https://ag.ny.gov/file-complaint/consumer"
                  className="text-link"
                  rel="noopener"
                >
                  New York State Attorney General
                </a>{" "}
                at any time.
              </p>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law",
          body: (
            <>
              <p>
                <PendingDetail field="governingLaw" />
              </p>
              <p>
                If you live in another state, you keep any consumer protections
                your own state&apos;s law gives you that can&apos;t be waived.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to these terms",
          body: (
            <p>
              We may update these terms. The current version and its effective
              date will be shown on this page.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <>
              <p>
                Call <PhoneLink /> with questions about these terms.
              </p>
              <p>
                Address: <PendingDetail field="postalAddress" />
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
