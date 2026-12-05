import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Support the Music",
  description:
    "Support Lucy Morningstar’s independent music with a voluntary contribution.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <>
      <PageIntro
        description="Help fund the songs, the road, and everything independent music asks for between shows."
        eyebrow="Support the Music"
        title="Keep the van rolling"
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <CheckoutView />
      </section>
    </>
  );
}
