import { LegalPage, PhoneLink, TextLink } from "@/components/legal-page";
import { PendingDetail } from "@/components/pending-detail";
import { PrivacyChoice } from "@/components/privacy-choice";
import { trackingEnabled } from "@/config/tracking";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Do Not Sell or Share My Personal Information",
  description:
    "Opt out of advertising and analytics tags on this browser, or ask Shopping Tech Support about the sale or sharing of your personal information.",
  path: "/do-not-sell",
  crumb: "Your privacy choices",
  legal: true,
  exactTitle: true,
};

export const metadata = pageMetadata(page);

export default function DoNotSellPage() {
  return (
    <LegalPage page={page}
      title="Do Not Sell or Share My Personal Information"
      intro="Use this page to opt out of advertising and analytics tags on this browser, or to ask us not to sell or share your personal information."
      sections={[
        {
          id: "browser-choice",
          title: "Opt out on this browser",
          body: (
            <>
              <PrivacyChoice trackingActive={trackingEnabled} />
              <p>
                Your choice is saved in this browser only. Repeat it on other
                browsers and devices, and again if you clear your site data.
              </p>
            </>
          ),
        },
        {
          id: "request",
          title: "Make a request to us",
          body: (
            <>
              <p>
                For information you&apos;ve given us by phone,
                contact us and say that you want to opt out of its sale or
                sharing.
              </p>
              <p>
                Privacy contact: <PendingDetail field="privacyContact" />
              </p>
              <p>
                Phone: <PhoneLink />
              </p>
              <p>
                Tell us how to reach you and what your request covers. We may ask
                for enough detail to find your information. We won&apos;t ask for
                passwords, verification codes or card numbers.
              </p>
            </>
          ),
        },
        {
          id: "what-counts",
          title: "What selling or sharing can mean",
          body: (
            <>
              <p>
                Some state laws use “sell” and “share” broadly. Letting an
                advertising company receive information about your visit can
                count, even when no money changes hands.
              </p>
              <p>
                {trackingEnabled
                  ? "If you accept them, the Google tags on this website send information that may fall under those definitions."
                  : "This website has no advertising or analytics tags switched on at present."}
              </p>
              <p>
                Who receives information today:{" "}
                <PendingDetail field="dataSharing" />
              </p>
            </>
          ),
        },
        {
          id: "new-york",
          title: "If you live in New York",
          body: (
            <p>
              New York doesn&apos;t currently have a general law giving residents
              a right to opt out of the sale or sharing of personal information.
              We offer the choices on this page to everyone, including New York
              residents.
            </p>
          ),
        },
        {
          id: "gpc",
          title: "Global Privacy Control",
          body: (
            <p>
              If your browser sends a Global Privacy Control signal, this website
              treats it as an opt-out and keeps advertising and analytics tags
              off. You don&apos;t need to do anything else on that browser.
            </p>
          ),
        },
        {
          id: "more",
          title: "More about your information",
          body: (
            <p>
              Our <TextLink href="/privacy-policy">Privacy Policy</TextLink>{" "}
              covers what we collect, how we use it and other rights you may have.
            </p>
          ),
        },
      ]}
    />
  );
}
