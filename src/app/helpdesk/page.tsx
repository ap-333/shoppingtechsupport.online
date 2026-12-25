import { Info } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { HelpdeskSearch } from "@/components/helpdesk-search";
import { PageHero } from "@/components/page-hero";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Online Shopping Help Topics",
  description:
    "Short, plain-language guides: find an order number, read a tracking status, fix a page that won't load, or work out why you can't sign in.",
  path: "/helpdesk",
  crumb: "Helpdesk",
  schemaType: "CollectionPage",
};

export const metadata = pageMetadata(page);

export default function HelpdeskPage() {
  return (
    <>
      <PageHero page={page}
        scene="helpdesk"
        title="Your Independent Online Shopping Helpdesk"
        call
      >
        <p>
          Search short guides to common shopping questions, or call if
          you&apos;d rather talk it through.
        </p>
      </PageHero>
      <div className="shell py-8 md:py-16">
        <p className="mb-7 flex text-[1rem] md:mb-10 gap-3.5 rounded-2xl border border-line bg-raised p-5 leading-normal">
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
