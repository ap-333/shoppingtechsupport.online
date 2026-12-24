import { Suspense } from "react";
import { connection } from "next/server";
import { CallButton } from "@/components/buttons";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { businessConfig, telHref } from "@/config/business";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Call Shopping Tech Support at ${businessConfig.phoneDisplay} for independent, general guidance on online shopping navigation and technical questions.`,
  path: "/contact",
});

/** Read at request time so the form follows the live server setting. */
async function ConfiguredForm() {
  await connection();
  return <ContactForm enabled={Boolean(process.env.CONTACT_WEBHOOK_URL)} />;
}

export default function ContactPage() {
  return (
    <>
      <PageHero scene="phone" title="Connect With Shopping Tech Support">
        <p>
          Calling is the quickest way to talk through what&apos;s on your
          screen. We&apos;re an independent service, not the support department
          of any store or platform.
        </p>
      </PageHero>
      <div className="shell grid items-start gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <section className="rounded-2xl border border-line bg-card p-6 sm:p-9">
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
              className="w-full sm:w-auto sm:px-8"
            >
              Call Now
            </CallButton>
          </div>
          <h3 className="mt-10 text-lg">Before you call</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-muted">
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
        <section>
          <h2 className="mb-6 text-2xl">Send a message</h2>
          <Suspense
            fallback={<p className="text-muted">Loading the contact form…</p>}
          >
            <ConfiguredForm />
          </Suspense>
        </section>
      </div>
    </>
  );
}
