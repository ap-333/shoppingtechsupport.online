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
import { JsonLd } from "@/components/json-ld";
import { ServiceIcon } from "@/components/service-icon";
import { businessConfig } from "@/config/business";
import { faqItems } from "@/content/faq";
import { services } from "@/content/services";
import { pageMetadata, type PageInfo } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const page: PageInfo = {
  title: `Online Shopping Help by Phone | ${businessConfig.brandName}`,
  exactTitle: true,
  description: `Independent help with shopping accounts, order details, delivery tracking and website problems, in plain language. Call ${businessConfig.phoneDisplay}.`,
  path: "/",
  crumb: "Home",
};

export const metadata = pageMetadata(page);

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
        <div className="shell grid items-center gap-8 py-8 md:gap-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-wide text-muted">
              INDEPENDENT ONLINE SHOPPING ASSISTANCE
            </p>
            <h1 className="text-display mt-3 md:mt-5">
              Need Help Navigating Online Shopping and Digital Accounts?
            </h1>
            <p className="mt-4 max-w-[56ch] text-lg md:mt-6 text-muted">
              Get independent guidance with shopping-related account navigation,
              order information, website accessibility, and common technical
              questions.
            </p>
            <div className="mt-6 flex flex-col gap-3 md:mt-8 sm:flex-row sm:flex-wrap">
              <CallButton />
              <LinkButton href="/services">Explore Our Services</LinkButton>
            </div>
            <div className="mt-6 flex max-w-md items-center md:mt-8 gap-4">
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
        <ul className="mt-6 grid gap-px md:mt-10 overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="relative grid grid-cols-[5.5rem_1fr] items-start gap-x-4 bg-card px-4 py-5 active:bg-elevated sm:flex sm:flex-col sm:items-stretch sm:p-8 sm:active:bg-card">
              <Scene
                name={service.icon}
                className="aspect-[4/3] w-full sm:mx-auto sm:mb-7 sm:max-w-60"
              />
              <div className="flex flex-1 flex-col">
                <h3 className="flex items-center gap-3 text-lg leading-snug sm:text-xl sm:leading-tight">
                  <ServiceIcon
                    name={service.icon}
                    className="size-6 shrink-0 text-brand max-sm:hidden"
                  />
                  {service.cardTitle}
                </h3>
                <p className="mt-1.5 flex-1 text-[1rem] leading-normal text-muted sm:mt-3 sm:text-[1.0625rem] sm:leading-[1.65]">
                  {service.cardText}
                </p>
                {/* On phones the whole row is the tap target. */}
                <Link
                  href={`/services#${service.id}`}
                  className="text-link mt-2 inline-flex items-center self-start font-semibold max-sm:after:absolute max-sm:after:inset-0 sm:mt-5 sm:min-h-11"
                >
                  Learn More
                  <span className="sr-only"> about {service.cardTitle}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="section-y shell grid gap-7 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="text-title">
              Independent Guidance, Without the Confusion
            </h2>
            <p className="mt-5 text-lg text-muted">
              Why choose Shopping Tech Support? Because you know what you&apos;re
              getting: general guidance from an independent service.
            </p>
          </div>
          <ul className="grid max-sm:divide-y max-sm:divide-line max-sm:overflow-hidden max-sm:rounded-2xl max-sm:border max-sm:border-line sm:grid-cols-2 sm:gap-4">
            {benefits.map(({ title, text }) => (
              <li key={title} className="bg-card p-5 sm:rounded-2xl sm:border sm:border-line sm:p-6">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1.5 text-muted sm:mt-2">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y shell">
        <h2 className="text-title">Getting Assistance Is Simple</h2>
        <ol className="mt-7 grid md:mt-12 md:grid-cols-3 md:gap-8">
          {processSteps.map(({ title, text }, index) => (
            <li key={title} className="group grid grid-cols-[2.75rem_1fr] gap-x-4 md:block">
              <div
                aria-hidden="true"
                className="flex flex-col items-center gap-2 md:flex-row md:gap-4"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-canvas text-lg font-bold">
                  {index + 1}
                </span>
                {index < processSteps.length - 1 && (
                  <span className="motion relative w-0.5 flex-1 bg-line max-md:mb-2 md:h-0.5 md:w-auto">
                    <i className="m-line m-line-stacked absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
                  </span>
                )}
              </div>
              <div className="pt-2 pb-8 group-last:pb-0 md:pt-5 md:pb-0">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 max-w-[42ch] text-muted md:mt-3">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <CallButton className="mt-12 max-md:hidden">
          Speak With Our Team — {businessConfig.phoneDisplay}
        </CallButton>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="section-y shell">
          <h2 className="text-title">What We Can and Cannot Help With</h2>
          <p className="mt-4 mb-7 max-w-[62ch] md:mb-10 text-lg text-muted">
            Check this before you call. For anything we cannot do directly, the
            platform you bought from is the place to go.
          </p>
          <ScopeColumns />
        </div>
      </section>

      <section className="section-y shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-14">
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
          <IndependentBadge className="mx-auto w-52 shrink-0 md:mx-0 lg:w-64" />
        </div>
        <div className="mt-8 md:mt-12">
          <RelationshipDiagram />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="section-y shell grid gap-7 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="text-title">Frequently Asked Questions</h2>
            <p className="mt-5 text-lg text-muted">
              Straight answers about what we do, and what we don&apos;t.
            </p>
            <LinkButton href="/faq" className="mt-6 max-sm:w-full">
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
      <JsonLd data={pageSchema(page)} />
    </>
  );
}
