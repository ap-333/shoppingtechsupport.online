import { LegalPage, PhoneLink } from "@/components/legal-page";
import { RelationshipDiagram } from "@/components/relationship-diagram";
import { businessConfig, footerDisclosure } from "@/config/business";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Independent Service Disclaimer",
  description:
    "Shopping Tech Support is independent and not affiliated with any retailer, marketplace, payment provider or shipping company. Read what that means.",
  path: "/disclaimer",
  crumb: "Independent Service Disclaimer",
  legal: true,
};

export const metadata = pageMetadata(page);

export default function DisclaimerPage() {
  return (
    <LegalPage page={page}
      title="Independent Service Disclaimer"
      intro={footerDisclosure}
      sections={[
        {
          id: "independent",
          title: "We are an independent service",
          body: (
            <>
              <p>
                {businessConfig.brandName} is a separate service with its own
                parent company, {businessConfig.parentCompany}. We offer general
                guidance to people who shop online.
              </p>
              <RelationshipDiagram />
            </>
          ),
        },
        {
          id: "no-representation",
          title: "We don't represent other companies",
          body: (
            <p>
              We are not the customer service department of any retailer or
              marketplace, and we don&apos;t speak or act for one. If you came
              here looking for a specific company&apos;s own support team, please
              use the contact details on that company&apos;s website or app.
            </p>
          ),
        },
        {
          id: "no-control",
          title: "What we don't control",
          body: (
            <>
              <p>We have no control over third-party:</p>
              <ul>
                <li>Accounts, sign-in systems or account reviews</li>
                <li>Orders, purchases or cancellations</li>
                <li>Payments, billing or refunds</li>
                <li>Shipping, tracking or delivery</li>
              </ul>
            </>
          ),
        },
        {
          id: "official-help",
          title: "When to use the official platform",
          body: (
            <p>
              For anything specific to your account or order, contact the relevant
              company directly. Type its web address yourself or open its app,
              then go to its help section. Avoid phone numbers and links in
              messages you weren&apos;t expecting.
            </p>
          ),
        },
        {
          id: "new-york",
          title: "Our New York commitment",
          body: (
            <p>
              {businessConfig.parentCompany} has its business address at{" "}
              {businessConfig.addressLine}. New York General Business Law section
              349 prohibits unfair, deceptive or abusive business practices.
              Being clear that we are independent, and about what we can&apos;t
              do, is part of how we follow it.
            </p>
          ),
        },
        {
          id: "scope",
          title: "The limits of our assistance",
          body: (
            <p>
              We provide general guidance on navigation, common terms and basic
              troubleshooting. We can&apos;t promise that it will settle an issue
              with another company, because that decision isn&apos;t ours.
            </p>
          ),
        },
        {
          id: "your-details",
          title: "Keep your details private",
          body: (
            <p>
              We will never need your password, a one-time passcode or your full
              payment card number. If anyone using our name asks for these, end
              the call and don&apos;t share them. You can reach us at{" "}
              <PhoneLink />.
            </p>
          ),
        },
      ]}
    />
  );
}
