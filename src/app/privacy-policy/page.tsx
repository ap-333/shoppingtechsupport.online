import { LegalPage, PhoneLink, TextLink } from "@/components/legal-page";
import { PendingDetail } from "@/components/pending-detail";
import { businessConfig } from "@/config/business";
import { callTrackingEnabled, trackingEnabled } from "@/config/tracking";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Shopping Tech Support handles contact form details, call information, cookies, analytics and privacy requests.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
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
                <strong>Information you give us,</strong> such as what you write
                in the contact form or tell us during a call.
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
          id: "contact-form",
          title: "Contact form information",
          body: (
            <>
              <p>
                When the contact form is available, it asks for your name, email
                address, inquiry category and message. We use these details to
                read and answer your message, and to prevent spam. While the form
                is marked as unavailable, it doesn&apos;t send us anything.
              </p>
              <p>
                Please don&apos;t include passwords, verification codes or card
                numbers.
              </p>
            </>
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
              {callTrackingEnabled && (
                <p>
                  If you accept advertising cookies, the phone number shown on
                  this website may be replaced with a forwarding number supplied
                  by Google. The call still reaches us. Google receives details
                  of the call, such as its time and length, so we can measure
                  whether an ad led to it.
                </p>
              )}
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and analytics",
          body: trackingEnabled ? (
            <>
              <p>
                We use Google tags for analytics or advertising. They load only
                if you accept them, and they may then set cookies and send Google
                information about your visit, such as the pages you view, your
                device and your approximate location.
              </p>
              <p>
                If you decline, or your browser sends a Global Privacy Control
                signal, these tags don&apos;t load. You can change your mind on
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
                  ? "If you accept advertising cookies, we may also measure whether a visit from an ad led to a call. Selecting a phone link is recorded only as a link click, not as a completed call."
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
                Contact form messages: <PendingDetail field="formRetention" />
              </li>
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
              The contact form is designed to collect only what&apos;s needed to
              answer you, and to turn away messages that appear to contain a card
              number. No website or phone system is completely secure, so please
              share as little sensitive information as possible.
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
