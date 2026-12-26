import { CallButton } from "@/components/buttons";
import { PageHero } from "@/components/page-hero";
import { businessConfig, telHref } from "@/config/business";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: `Contact Us: ${businessConfig.phoneDisplay}`,
  description: `Call Shopping Tech Support at ${businessConfig.phoneDisplay} for independent, general guidance on online shopping navigation and technical questions.`,
  path: "/contact",
  crumb: "Contact",
  schemaType: "ContactPage",
};

export const metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <>
      <PageHero page={page} scene="phone" title="Connect With Shopping Tech Support">
        <p>
          Calling is the quickest way to talk through what&apos;s on your
          screen. We&apos;re an independent service, not the support department
          of any store or platform.
        </p>
      </PageHero>
      <div className="shell grid items-start gap-8 py-8 md:py-20 lg:grid-cols-2 lg:gap-16">
        <section className="rounded-2xl border border-line bg-card p-5 sm:p-9">
          <h2 className="text-2xl">Call us</h2>
          <a
            href={telHref}
            aria-label={`Phone: ${businessConfig.phoneDisplay}`}
            className="mt-4 inline-block text-[clamp(1.875rem,1.4rem+2.2vw,2.75rem)] leading-tight font-bold [font-stretch:88%] hover:text-accent-hover"
          >
            {businessConfig.phoneDisplay}
          </a>
          <div className="mt-6">
            <CallButton
              label={`Call now, ${businessConfig.phoneDisplay}`}
              className="min-h-14 w-full text-lg sm:w-auto sm:px-8"
            >
              Call Now
            </CallButton>
          </div>
          <h3 className="mt-8 text-lg">Business address</h3>
          <address className="mt-2 leading-relaxed text-muted not-italic">
            {businessConfig.parentCompany}
            <br />
            {businessConfig.address.street}
            <br />
            {businessConfig.address.city}, {businessConfig.address.state}{" "}
            {businessConfig.address.zip}
          </address>
        </section>
        <section className="lg:py-9">
          <h2 className="text-2xl">Before you call</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-muted">
            <li>Open the page you&apos;re asking about, if you can.</li>
            <li>Note any error message word for word.</li>
            <li>
              Keep passwords, verification codes and full card numbers to
              yourself. We don&apos;t need them.
            </li>
            <li>
              For a refund, cancellation or payment problem, contact the platform
              you bought from.
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
