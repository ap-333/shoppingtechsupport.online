import type { Metadata } from "next";
import { CallButton, LinkButton } from "@/components/buttons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { 
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageHero
      title="We Can't Find That Page"
      actions={
        <>
          <LinkButton href="/">Go to the homepage</LinkButton>
          <LinkButton href="/helpdesk">Search help topics</LinkButton>
          <CallButton />
        </>
      }
    >
      <p>
        The address may have been typed incorrectly, or the page may have moved.
      </p>
    </PageHero>
  );
}
