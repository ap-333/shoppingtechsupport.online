import { LegalPage, PhoneLink, TextLink } from "@/components/legal-page";
import { PendingDetail } from "@/components/pending-detail";
import { businessConfig } from "@/config/business";
import { trackingEnabled } from "@/config/tracking";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Privacy Policy",
  description:
    "How Shopping Tech Support handles call information, cookies, analytics and privacy requests, and the choices you have about your information.",
  path: "/privacy-policy",
  crumb: "Privacy Policy",
  legal: true,
};

export const metadata = pageMetadata(page);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage page={page}
      title="Privacy Policy"
      intro="This policy explains what information we collect when you use this website or call us, why we collect it, and the choices you have."
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>
                {businessConfig.brandName} is an independent online shopping
                assistance service. Its parent company is{" "}
                {businessConfig.parentCompany}. In this policy, “we” and “us”
                mean {businessConfig.brandName}.
              </p>
              <p>
                Legal entity: <PendingDetail field="legalEntity" />
              </p>
              <p>
                Address: <PendingDetail field="postalAddress" />
              </p>
            </>
          ),
        },
        {
          id: "information-we-collect",
          title: "Information we collect",
          body: (
            <ul>
              <li>
                <strong>Information you give us,</strong> such as what you tell
                us during a call.
              </li>
              <li>
                <strong>Technical information,</strong> such as your IP address,
                browser type and the pages requested. Web servers normally
                receive this to deliver a website and keep it secure.
              </li>
              <li>
                <strong>Your privacy choice,</strong> which is saved in your own
                browser if you make one.
              </li>
            </ul>
          ),
        },
        {
          id: "calls",
          title: "Call information",
          body: (
            <>
              <p>
                When you call, we and the phone providers involved may receive
                your phone number, along with the date, time and length of the
                call. We also hear whatever you choose to tell us.
              </p>
              <p>
                Call recording: <PendingDetail field="callHandling" />
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and analytics",
          body: trackingEnabled ? (
            <>
              <p>
                We use a Google Ads tag. It loads only if you accept it, and it
                may then set cookies and send Google
                information about your visit, such as the pages you view, your
                device and your approximate location.
              </p>
              <p>
                If you decline, or your browser sends a Global Privacy Control
                signal, the tag doesn&apos;t load. You can change your mind on
                the <TextLink href="/do-not-sell">privacy choices page</TextLink>.
              </p>
            </>
          ) : (
            <>
              <p>
                No analytics or advertising tags are switched on for this website
                at present, and we don&apos;t set cookies for those purposes.
              </p>
              <p>
                If that changes, this policy will be updated, the tags will load
                only if you accept them, and we will honor Global Privacy Control
                signals.
              </p>
            </>
          ),
        },
        {
          id: "advertising",
          title: "Advertising measurement",
          body: (
            <>
              <p>
                We may advertise through paid search. If you arrive by selecting
                an ad, the advertising platform may record that click under its
                own privacy policy.
              </p>
              <p>
                {trackingEnabled
                  ? "If you accept advertising cookies, Google Ads also receives information about your visit, including whether you tap a phone link, which helps us measure our ads. It may be used to show you our ads on other websites."
                  : "This website doesn't currently send advertising platforms any information about what you do here."}
              </p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Who receives information",
          body: (
            <>
              <p>
                Companies that help us operate, such as website hosting and phone
                providers, process information as part of that work.
                {trackingEnabled &&
                  " If you accept analytics or advertising cookies, Google receives information too."}{" "}
                We may also disclose information when the law requires it.
              </p>
              <p>
                Current recipients: <PendingDetail field="dataSharing" />
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "How long we keep information",
          body: (
            <ul>
              <li>
                Call records: <PendingDetail field="callRetention" />
              </li>
              <li>
                Your saved privacy choice stays in your browser until you clear
                its site data.
              </li>
            </ul>
          ),
        },
        {
          id: "security",
          title: "Data security",
          body: (
            <p>
              This website has no form or account for you to enter personal
              details into. No website or phone system is completely secure, so
              please share as little sensitive information as possible, and never
              tell us a password, verification code or full card number. The{" "}
              <TextLink href="#new-york">New York section</TextLink> below covers
              our security and breach notice duties.
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your privacy rights",
          body: (
            <>
              <p>
                Some US states give residents rights over their personal
                information. Depending on where you live and whether the law
                applies to us, these may include asking to see, correct or delete
                your information, or to opt out of its sale or sharing.
              </p>
              <p>
                You can ask us about any of these. We may need to confirm who you
                are first, but we will never ask for a password or verification
                code to another company&apos;s account.
              </p>
            </>
          ),
        },
        {
          id: "new-york",
          title: "New York privacy and security law",
          body: (
            <>
              <p>
                New York&apos;s SHIELD Act (General Business Law sections 899-aa
                and 899-bb) protects certain sensitive details about New York
                residents. The law calls these “private information”. Examples
                are Social Security numbers, financial account numbers and the
                sign-in details for an online account. We ask you not to give us
                any of these.
              </p>
              <p>If we ever hold private information covered by that law, we will:</p>
              <ul>
                <li>
                  Use reasonable administrative, technical and physical
                  safeguards to protect it.
                </li>
                <li>
                  Dispose of it securely within a reasonable time once we no
                  longer need it.
                </li>
                <li>
                  Tell affected New York residents about a breach without
                  unreasonable delay, and within 30 days of discovering it, and
                  notify the state agencies the law names. The law allows limited
                  exceptions, such as a delay that law enforcement needs.
                </li>
              </ul>
              <p>
                New York doesn&apos;t currently have a general consumer privacy
                law that gives residents a right to see, correct or delete their
                information. You can still ask us, and we will consider your
                request. You can also raise a concern with the{" "}
                <a
                  href="https://ag.ny.gov/file-complaint/consumer"
                  className="text-link"
                  rel="noopener"
                >
                  New York State Attorney General
                </a>.
              </p>
            </>
          ),
        },
        {
          id: "requests",
          title: "How to make a privacy request",
          body: (
            <>
              <p>
                Privacy contact: <PendingDetail field="privacyContact" />
              </p>
              <p>
                You can also call <PhoneLink /> and say you&apos;d like to make a
                privacy request. To opt out of advertising and analytics tags,
                use the{" "}
                <TextLink href="/do-not-sell">
                  Do Not Sell or Share My Personal Information
                </TextLink>{" "}
                page.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              If our practices change, we will update this page and its effective
              date.
            </p>
          ),
        },
      ]}
    />
  );
}
