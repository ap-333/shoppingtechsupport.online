import { CtaBand } from "@/components/cta-band";
import { FaqSearch } from "@/components/faq-search";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { faqItems } from "@/content/faq";
import { pageMetadata, type PageInfo } from "@/lib/metadata";

const page: PageInfo = {
  title: "Online Shopping Assistance FAQ",
  description:
    "Answers about our independent online shopping assistance: what we can help with, what we can't do, and how to keep your account details safe.",
  path: "/faq",
  crumb: "FAQ",
};

export const metadata = pageMetadata(page);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero page={page}
        scene="question"
        title="Frequently Asked Questions"
        call
      >
        <p>What we can do, what we can&apos;t, and who to contact instead.</p>
      </PageHero>
      <div className="shell py-8 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl md:mb-6">Find an answer</h2>
          <FaqSearch />
        </div>
      </div>
      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
