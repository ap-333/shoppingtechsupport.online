import { LinkButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { RelationshipDiagram } from "@/components/relationship-diagram";
import { businessConfig } from "@/config/business";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "About Shopping Tech Support",
  description:
    "Shopping Tech Support is an independent service that explains online shopping accounts, order pages and common website problems in plain language.",
  path: "/about",
  exactTitle: true,
  crumb: "About",
  schemaType: "AboutPage",
};

export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <PageHero page={page}
        scene="guide"
        title="Independent Help for Everyday Digital Shopping Questions"
        call
        actions={<LinkButton href="/services">Explore Our Services</LinkButton>}
      >
        <p>
          Shopping Tech Support gives general guidance to people who are stuck
          on an online shopping page and want someone to explain it.
        </p>
      </PageHero>

      <article className="shell section-y">
        <div className="mx-auto max-w-[68ch] space-y-9 text-[1.0625rem] md:space-y-14 md:text-lg [&_h2]:mb-3 [&_h2]:text-[1.75rem] [&_p]:text-muted [&_p+p]:mt-4">
          <section>
            <h2>What we do</h2>
            <p>
              We explain how online shopping accounts, order pages and tracking
              pages are usually laid out, and what the words on them commonly
              mean. We also suggest basic checks for pages that won&apos;t load
              or buttons that don&apos;t respond.
            </p>
            <p>
              You keep your own device in front of you and stay signed in to your
              own account. We talk through where to look and what to try.
            </p>
          </section>
          <section>
            <h2>Why the service exists</h2>
            <p>
              Shopping online means dealing with many different websites, and
              each arranges its menus, orders and help pages in its own way. A
              simple question, such as where to find an order number, can take
              far longer than it should.
            </p>
            <p>
              Some people would rather ask a person than search through help
              articles. This service is for them.
            </p>
          </section>
          <section>
            <h2>Why clear guidance matters</h2>
            <p>
              Confusion costs people time, and it can put them at risk. Someone
              who isn&apos;t sure where to find help is more likely to trust the
              wrong link or share a detail they should keep private. Knowing how
              these pages normally work makes it easier to notice when something
              isn&apos;t right.
            </p>
          </section>
        </div>

        <div className="my-10 md:my-16">
          <RelationshipDiagram />
        </div>

        <div className="mx-auto max-w-[68ch] space-y-9 text-[1.0625rem] md:space-y-14 md:text-lg [&_h2]:mb-3 [&_h2]:text-[1.75rem] [&_p]:text-muted [&_p+p]:mt-4">
          <section>
            <h2>What independent means</h2>
            <p>
              We are not a retailer, marketplace, payment processor or shipping
              carrier, and we are not the customer service department of one. No
              third-party platform endorses or sponsors us. Our parent company is{" "}
              {businessConfig.parentCompany}, based in Jamaica, New York.
            </p>
          </section>
          <section>
            <h2>Where our help stops</h2>
            <p>
              We can&apos;t open your account, change or cancel an order, issue a
              refund, take a payment for a purchase or move a delivery. Only the
              company that holds your account or package can do those things.
            </p>
            <p>
              When that&apos;s what you need, the right next step is to contact
              that company through its own website or app.
            </p>
          </section>
          <section>
            <h2>How we communicate</h2>
            <p>
              We aim to say plainly what we can help with and what we can&apos;t.
              We don&apos;t promise outcomes that another company controls. And
              we will never need your password, a verification code or your full
              card number.
            </p>
          </section>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
