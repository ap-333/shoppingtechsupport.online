import type { ReactNode } from "react";
import Link from "next/link";
import { businessConfig, telHref } from "@/config/business";
import { PageHero } from "./page-hero";
import { PendingDetail } from "./pending-detail";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero title={title}>
        <p>{intro}</p>
        <p className="text-[1rem]">
          Effective date: <PendingDetail field="effectiveDate" />
        </p>
      </PageHero>
      <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-lg">On this page</h2>
          <ul className="mt-3 text-[0.9375rem]">
            {sections.map(({ id, title: label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block py-1.5 leading-snug text-muted hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-[72ch] space-y-12">
          {sections.map(({ id, title: heading, body }) => (
            <section key={id} id={id}>
              <h2 className="text-2xl">{heading}</h2>
              <div className="mt-4 space-y-4 text-muted [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
    </Link>
  );
}

export function PhoneLink() {
  return (
    <a
      href={telHref}
      className="text-link whitespace-nowrap"
      aria-label={`Call ${businessConfig.phoneDisplay}`}
    >
      {businessConfig.phoneDisplay}
    </a>
  );
}
