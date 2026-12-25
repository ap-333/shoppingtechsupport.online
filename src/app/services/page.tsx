import Link from "next/link";
import { Check, X } from "lucide-react";
import { CallButton, LinkButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Scene } from "@/components/scene";
import { ServiceIcon } from "@/components/service-icon";
import { businessConfig } from "@/config/business";
import { helpTopics } from "@/content/helpdesk";
import { services } from "@/content/services";
import { pageMetadata, type PageInfo } from "@/lib/metadata";
import { servicesSchema } from "@/lib/schema";

const page: PageInfo = {
  title: "Online Shopping Help Services",
  description:
    "Independent phone guidance for shopping accounts, order details, delivery tracking, checkout and website problems. See what each service covers.",
  path: "/services",
  crumb: "Services",
  schemaType: "CollectionPage",
};

export const metadata = pageMetadata(page);

export default function ServicesPage() {
  return (
    <>
      <PageHero page={page}
        scene="purchase"
        title="Online Shopping and Technical Assistance Services"
        call
      >
        <p>
          Six kinds of general guidance, each with its limits spelled out. You
          stay in control of your own accounts and devices throughout.
        </p>
      </PageHero>

      <div className="shell grid gap-9 py-8 md:gap-10 md:py-20 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <nav
          aria-label="Services on this page"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <ul className="max-lg:overflow-hidden max-lg:rounded-2xl max-lg:border max-lg:border-line max-lg:bg-card max-lg:[&>li+li]:border-t max-lg:[&>li+li]:border-line lg:space-y-1 lg:border-l lg:border-line">
            {services.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-12 items-center px-5 leading-snug text-muted hover:text-ink active:bg-elevated active:text-ink lg:min-h-11 lg:pr-0"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12 md:space-y-20">
          {services.map((service) => (
            <section key={service.id} id={service.id}>
              <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
                <div>
                  <ServiceIcon
                    name={service.icon}
                    className="size-9 text-brand max-sm:hidden"
                  />
                  <h2 className="text-title sm:mt-5">{service.title}</h2>
                  <p className="mt-3 max-w-[62ch] text-lg sm:mt-4 text-muted">
                    {service.summary}
                  </p>
                </div>
                <Scene
                  name={service.icon}
                  className="aspect-[4/3] w-36 shrink-0 sm:w-52 lg:w-64"
                />
              </div>

              <div className="mt-6 grid overflow-hidden sm:mt-8 rounded-2xl border border-line md:grid-cols-2">
                <div className="bg-card p-5 sm:p-7">
                  <h3 className="text-lg">What it covers</h3>
                  <ul className="mt-4 space-y-3">
                    {service.covers.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <Check
                          aria-hidden="true"
                          className="size-5 shrink-0 text-accent"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-line p-5 sm:p-7 md:border-t-0 md:border-l">
                  <h3 className="text-lg">Outside the scope</h3>
                  <ul className="mt-4 space-y-3 text-muted">
                    {service.outside.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <X aria-hidden="true" className="size-5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-line bg-raised p-5 sm:p-7 md:col-span-2">
                  <h3 className="text-lg">What you can expect</h3>
                  <p className="mt-2 max-w-[65ch] text-muted">{service.expect}</p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg">Common questions</h3>
                <ul className="mt-1 md:mt-2">
                  {helpTopics
                    .filter(({ id }) => service.topics.includes(id))
                    .map(({ id, title }) => (
                      <li key={id}>
                        <Link
                          href={`/helpdesk#${id}`}
                          className="text-link inline-flex min-h-11 items-center leading-snug"
                        >
                          {title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 *:mt-5 sm:flex-row sm:flex-wrap sm:*:mt-6">
                <CallButton
                  className="max-md:hidden"
                  label={`Call ${businessConfig.phoneDisplay} about ${service.title.toLowerCase()}`}
                />
                {service.id === "technical-assistance" && (
                  <LinkButton href="/technical-assistance">
                    Read the technical guides
                  </LinkButton>
                )}
                {service.id === "general-helpdesk" && (
                  <LinkButton href="/helpdesk">Browse the helpdesk</LinkButton>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand
        title="Not Sure Which Service Fits?"
        text="Call and describe what's on your screen. If it's something only the platform can do, we'll tell you."
      />
      <JsonLd data={servicesSchema} />
    </>
  );
}
