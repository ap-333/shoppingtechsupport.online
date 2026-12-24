import { Check, X } from "lucide-react";
import { CallButton, LinkButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Scene } from "@/components/scene";
import { ServiceIcon } from "@/components/service-icon";
import { businessConfig } from "@/config/business";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Online Shopping and Technical Assistance Services",
  description:
    "See what our independent shopping account guidance, order information help and technical assistance cover, and what falls outside our scope.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        scene="purchase"
        title="Online Shopping and Technical Assistance Services"
        actions={<CallButton />}
      >
        <p>
          Six kinds of general guidance, each with its limits spelled out. You
          stay in control of your own accounts and devices throughout.
        </p>
      </PageHero>

      <div className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <nav
          aria-label="Services on this page"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <ul className="space-y-1 border-l border-line">
            {services.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-11 items-center pl-5 leading-snug text-muted hover:text-ink"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          {services.map((service) => (
            <section key={service.id} id={service.id}>
              <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
                <div>
                  <ServiceIcon
                    name={service.icon}
                    className="size-9 text-brand"
                  />
                  <h2 className="text-title mt-5">{service.title}</h2>
                  <p className="mt-4 max-w-[62ch] text-lg text-muted">
                    {service.summary}
                  </p>
                </div>
                <Scene
                  name={service.icon}
                  className="aspect-[4/3] w-52 shrink-0 lg:w-64"
                />
              </div>

              <div className="mt-8 grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
                <div className="bg-card p-6 sm:p-7">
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
                <div className="border-t border-line p-6 sm:p-7 md:border-t-0 md:border-l">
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
                <div className="border-t border-line bg-raised p-6 sm:p-7 md:col-span-2">
                  <h3 className="text-lg">What you can expect</h3>
                  <p className="mt-2 max-w-[65ch] text-muted">{service.expect}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CallButton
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
    </>
  );
}
