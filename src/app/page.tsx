import Link from "next/link";
import { AccordionItem } from "@/components/accordion-item";
import { CallButton, LinkButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import {
  IndependentBadge,
  IndependentMark,
} from "@/components/independent-badge";
import { RelationshipDiagram } from "@/components/relationship-diagram";
import { ScopeColumns } from "@/components/scope-columns";
import { DeliveryRoute, Scene } from "@/components/scene";
import { ScreenGuide } from "@/components/screen-guide";
import { ServiceIcon } from "@/components/service-icon";
import { businessConfig } from "@/config/business";
import { faqItems } from "@/content/faq";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  // The layout's title template doesn't apply to the root page.
  title: `Online Shopping Assistance | ${businessConfig.brandName}`,
  description: `Independent guidance with shopping account navigation, order information, delivery tracking and common website problems. Call ${businessConfig.phoneDisplay}.`,
  path: "/",
});

const benefits = [
  {
    title: "Clear Communication",
    text: "We use plain words and explain any term you're likely to meet on the page.",
  },
  {
    title: "Independent Assistance",
    text: "We don't represent a store or marketplace, and we say so before you call.",
  },
  {
    title: "Consumer-Friendly Guidance",
    text: "You don't need technical knowledge. Describe what you see and we start there.",
  },
  {
    title: "Easy Phone Access",
    text: `One number, ${businessConfig.phoneDisplay}, on every page of this website.`,
  },
];

const processSteps = [
  {
    title: "Connect With Our Team",
    text: "Call our assistance line and explain the general shopping or technical question you need help with.",
  },
  {
    title: "Explain Your Concern",
    text: "Describe the issue without sharing passwords, verification codes, or sensitive payment information.",
  },
  {
    title: "Receive General Guidance",
    text: "Our team can provide relevant navigation assistance and troubleshooting guidance within the scope of our independent service.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-x-clip border-b border-line">
        <div className="shell grid items-center gap-14 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-wide text-muted">
              INDEPENDENT ONLINE SHOPPING ASSISTANCE
            </p>
            <h1 className="text-display mt-5">
              Need Help Navigating Online Shopping and Digital Accounts?
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg text-muted">
              Get independent guidance with shopping-related account navigation,
              order information, website accessibility, and common technical
              questions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton />
              <LinkButton href="/services">Explore Our Services</LinkButton>
            </div>
            <div className="mt-8 flex max-w-md items-center gap-4">
              <IndependentMark className="size-16 shrink-0" />
              <div className="leading-snug">
                <p className="font-semibold">Independent Support</p>
                <p className="mt-1 text-[0.9375rem] text-muted">
                  Independent assistance service. Not affiliated with any
                  retailer or marketplace.
                </p>
              </div>
            </div>
          </div>
          <div>
            <DeliveryRoute className="-mb-2" />
            <ScreenGuide />
          </div>
        </div>
      </section>

      <section className="section-y shell">
        <h2 className="text-title">How We Can Help</h2>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="flex flex-col bg-card p-6 sm:p-8">
              <Scene
                name={service.icon}
                className="mx-auto mb-7 aspect-[4/3] w-full max-w-60"
              />
              <h3 className="flex items-center gap-3 text-xl">
                <ServiceIcon
                  name={service.icon}
                  className="size-6 shrink-0 text-brand"
                />
                {service.cardTitle}
              </h3>
              <p className="mt-3 flex-1 text-muted">{service.cardText}</p>
              <Link
                href={`/services#${service.id}`}
                className="text-link mt-5 inline-flex min-h-11 items-center self-start font-semibold"
              >
                Learn More
                <span className="sr-only"> about {service.cardTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="section-y shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="text-title">
              Independent Guidance, Without the Confusion
            </h2>
            <p className="mt-5 text-lg text-muted">
              Why choose Shopping Tech Support? Because you know what you&apos;re
              getting: general guidance from an independent service.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ title, text }) => (
              <li key={title} className="rounded-2xl border border-line bg-card p-6">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y shell">
        <h2 className="text-title">Getting Assistance Is Simple</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {processSteps.map(({ title, text }, index) => (
            <li key={title}>
              <div aria-hidden="true" className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-canvas text-lg font-bold">
                  {index + 1}
                </span>
                {index < processSteps.length - 1 && (
                  <span className="motion relative hidden h-0.5 flex-1 bg-line md:block">
                    <i className="m-line absolute -top-1 left-1/2 size-2.5 rounded-full bg-accent" />
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl">{title}</h3>
              <p className="mt-3 max-w-[42ch] text-muted">{text}</p>
            </li>
          ))}
        </ol>
        <CallButton className="mt-12 w-full sm:w-auto">
          Speak With Our Team — {businessConfig.phoneDisplay}
        </CallButton>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="section-y shell">
          <h2 className="text-title">What We Can and Cannot Help With</h2>
          <p className="mt-4 mb-10 max-w-[62ch] text-lg text-muted">
            Check this before you call. For anything we cannot do directly, the
            platform you bought from is the place to go.
          </p>
          <ScopeColumns />
        </div>
      </section>

      <section className="section-y shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-14">
          <div className="max-w-3xl">
            <h2 className="text-title">
              Independent Assistance. Clear Expectations.
            </h2>
            <div className="mt-5 space-y-4 text-lg text-muted">
              <p>
                Shopping Tech Support is an independent service. We do not
                represent the official customer service department of any retailer,
                marketplace, or shipping provider.
              </p>
              <p>
                You may need to contact the relevant platform directly for
                account-specific changes, refunds, payment issues, or order
                modifications.
              </p>
            </div>
          </div>
          <IndependentBadge className="mx-auto w-56 shrink-0 md:mx-0 lg:w-64" />
        </div>
        <div className="mt-12">
          <RelationshipDiagram />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="section-y shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="text-title">Frequently Asked Questions</h2>
            <p className="mt-5 text-lg text-muted">
              Straight answers about what we do, and what we don&apos;t.
            </p>
            <LinkButton href="/faq" className="mt-7">
              See all questions
            </LinkButton>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            {faqItems
              .filter((item) => item.featured)
              .map((item) => (
                <AccordionItem key={item.question} title={item.question}>
                  <p>{item.answer}</p>
                </AccordionItem>
              ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
