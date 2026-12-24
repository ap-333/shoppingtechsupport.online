import { CallButton } from "@/components/buttons";
import { CtaBand } from "@/components/cta-band";
import { FaqSearch } from "@/components/faq-search";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { faqItems } from "@/content/faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about our independent online shopping assistance: what we can help with, what we can't do, and how to keep your account details safe.",
  path: "/faq",
});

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
      <PageHero
        scene="question"
        title="Frequently Asked Questions"
        actions={<CallButton />}
      >
        <p>What we can do, what we can&apos;t, and who to contact instead.</p>
      </PageHero>
      <div className="shell py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl">Find an answer</h2>
          <FaqSearch />
        </div>
      </div>
      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
