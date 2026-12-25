import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { businessConfig, telHref } from "@/config/business";
import type { PageInfo } from "@/lib/metadata";
import { PageHero } from "./page-hero";
import { PendingDetail } from "./pending-detail";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  page,
  title,
  intro,
  sections,
}: {
  page: PageInfo;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero page={page} title={title}>
        <p>{intro}</p>
        <p className="text-[1rem]">
          Effective date: <PendingDetail field="effectiveDate" />
        </p>
      </PageHero>
      <div className="shell grid gap-9 py-9 md:py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="On this page">
          <details className="group rounded-2xl border border-line bg-card lg:hidden">
            <summary className="flex min-h-14 items-center justify-between gap-4 rounded-2xl px-5 font-semibold active:bg-elevated">
              On this page
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
              />
            </summary>
            <SectionLinks sections={sections} className="px-5 pb-3" />
          </details>
          <div className="max-lg:hidden lg:sticky lg:top-28">
            <h2 className="text-lg">On this page</h2>
            <SectionLinks sections={sections} className="mt-3 text-[0.9375rem]" />
          </div>
        </nav>
        <div className="max-w-[72ch] space-y-9 md:space-y-12">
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

function SectionLinks({
  sections,
  className,
}: {
  sections: LegalSection[];
  className: string;
}) {
  return (
    <ul className={className}>
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex min-h-11 items-center py-1.5 leading-snug text-muted hover:text-ink active:text-ink lg:min-h-0"
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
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
