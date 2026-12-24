import { Info } from "lucide-react";
import { CallButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { HelpdeskSearch } from "@/components/helpdesk-search";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Shopping Helpdesk: Search Help Topics",
  description:
    "Search plain-language help topics on shopping accounts, order information, delivery tracking, website accessibility and browser problems.",
  path: "/helpdesk",
});

export default function HelpdeskPage() {
  return (
    <>
      <PageHero
        scene="helpdesk"
        title="Your Independent Online Shopping Helpdesk"
        actions={<CallButton />}
      >
        <p>
          Search short guides to common shopping questions, or call if
          you&apos;d rather talk it through.
        </p>
      </PageHero>
      <div className="shell py-12 md:py-16">
        <p className="mb-10 flex gap-3.5 rounded-2xl border border-line bg-raised p-5 leading-normal">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
          This helpdesk provides general guidance. It does not provide direct
          access to third-party accounts or replace the official support channels
          of external platforms.
        </p>
        <HelpdeskSearch />
      </div>
      <CtaBand
        title="Can't Find Your Topic?"
        text="Call and describe what you see. We can talk through general navigation and technical questions."
      />
    </>
  );
}
