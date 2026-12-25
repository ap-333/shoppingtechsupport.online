import { ShieldCheck } from "lucide-react";
import { LinkButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { technicalGuides } from "@/content/technical";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Fix Common Shopping Website Problems",
  description:
    "Shopping page blank, slow or not responding? Follow simple checks for browsers, connections, menus and accessibility settings, step by step.",
  path: "/technical-assistance",
  crumb: "Technical assistance",
};

export const metadata = pageMetadata(page);

export default function TechnicalAssistancePage() {
  return (
    <>
      <PageHero page={page}
        scene="technical"
        title="Technical Guidance for Everyday Online Shopping"
        call
        actions={<LinkButton href="/helpdesk">Browse the helpdesk</LinkButton>}
      >
        <p>
          Basic checks you can do yourself when a shopping website doesn&apos;t
          load, respond or read the way it should.
        </p>
      </PageHero>

      <div className="shell py-8 md:py-20">
        <aside
          aria-labelledby="safety-heading"
          className="rounded-2xl border border-line bg-raised p-5 sm:p-8"
        >
          <h2 id="safety-heading" className="flex items-center gap-3 text-xl">
            <ShieldCheck aria-hidden="true" className="size-6 shrink-0 text-accent" />
            Stay safe while you troubleshoot
          </h2>
          <ul className="mt-4 grid list-disc gap-x-12 gap-y-2 pl-5 text-muted md:grid-cols-2">
            <li>Keep antivirus, firewall and browser protections turned on.</li>
            <li>Don&apos;t install remote-access software for someone you don&apos;t know.</li>
            <li>Never share a password or verification code.</li>
            <li>Download software only from its maker or your device&apos;s app store.</li>
          </ul>
        </aside>

        <div className="mt-6">
          {technicalGuides.map((guide) => (
            <section
              key={guide.id}
              id={guide.id}
              className="grid gap-5 border-b border-line py-9 md:gap-6 md:py-12 last:border-b-0 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
            >
              <div>
                <h2 className="text-[1.75rem]">{guide.title}</h2>
                <p className="mt-4 text-muted">{guide.intro}</p>
              </div>
              <div>
                <ol className="list-decimal space-y-3.5 pl-6 marker:font-semibold marker:text-brand">
                  {guide.steps.map((step) => (
                    <li key={step} className="pl-2">
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-l-2 border-control pl-4 text-muted">
                  {guide.limit}
                </p>
              </div>
            </section>
          ))}
        </div>

        <section className="rounded-2xl border border-line bg-card p-5 sm:p-8">
          <h2 className="text-2xl">Guidance, not repair</h2>
          <p className="mt-4 max-w-[70ch] text-muted">
            These steps are general education. We don&apos;t repair devices or
            connect to them, and we can&apos;t fix faults on a shopping
            platform&apos;s own website or app. If a problem is on the
            platform&apos;s side, its official support team is the one to
            contact. For a damaged or failing device, go to the manufacturer or a
            repair shop you trust.
          </p>
        </section>
      </div>
      <CtaBand
        title="Still Stuck After These Steps?"
        text="Call and tell us what you've tried. We can talk through general troubleshooting with you."
      />
    </>
  );
}
