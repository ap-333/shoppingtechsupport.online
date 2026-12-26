import { LegalPage, PhoneLink, TextLink } from "@/components/legal-page";
import { PendingDetail } from "@/components/pending-detail";
import { businessConfig } from "@/config/business";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Advertiser Disclosure",
  description:
    "How Shopping Tech Support uses paid search advertising, what our ads do and don't mean, and how any compensation is disclosed.",
  path: "/advertiser-disclosure",
  crumb: "Advertiser Disclosure",
  legal: true,
};

export const metadata = pageMetadata(page);

export default function AdvertiserDisclosurePage() {
  return (
    <LegalPage page={page}
      title="Advertiser Disclosure"
      intro="You may have reached this website through an ad. This page explains who paid for it and what it does and doesn't mean."
      sections={[
        {
          id: "paid-search",
          title: "We may use paid advertising",
          body: (
            <p>
              This website may receive visitors through paid search advertising.
              Those ads promote {businessConfig.brandName}, an independent
              assistance service whose parent company is{" "}
              {businessConfig.parentCompany}.
            </p>
          ),
        },
        {
          id: "no-relationship",
          title: "An ad isn't an official relationship",
          body: (
            <p>
              Seeing our ad beside search results doesn&apos;t mean that a
              retailer, marketplace, payment provider, shipping company or search
              engine endorses us or works with us. We have no official connection
              to any of them. Our{" "}
              <TextLink href="/disclaimer">
                Independent Service Disclaimer
              </TextLink>{" "}
              has the details.
            </p>
          ),
        },
        {
          id: "identity",
          title: "How we identify ourselves",
          body: (
            <p>
              Every page of this website shows our own name and states that we are
              independent. The footer on each page links to our disclaimer, terms
              and privacy information.
            </p>
          ),
        },
        {
          id: "new-york-advertising-law",
          title: "New York advertising law",
          body: (
            <p>
              New York General Business Law sections 350 and 350-a prohibit false
              advertising, including ads that mislead by leaving out important
              facts. We are committed to following them, so our ads should never
              suggest that we are another company or promise a result we
              can&apos;t control. If you see one that does, please call{" "}
              <PhoneLink />.
            </p>
          ),
        },
        {
          id: "compensation",
          title: "Referral and affiliate compensation",
          body: (
            <>
              <p>
                Compensation: <PendingDetail field="compensation" />
              </p>
              <p>
                If we&apos;re paid for referring you to another company&apos;s
                product or service, that should be made clear to you where the
                referral appears.
              </p>
            </>
          ),
        },
        {
          id: "measurement",
          title: "Measuring our ads",
          body: (
            <p>
              Our{" "}
              <TextLink href="/privacy-policy#advertising">Privacy Policy</TextLink>{" "}
              explains what information may be used to measure advertising, and
              the{" "}
              <TextLink href="/do-not-sell">privacy choices page</TextLink> lets
              you opt out.
            </p>
          ),
        },
      ]}
    />
  );
}
