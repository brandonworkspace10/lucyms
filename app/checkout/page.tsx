import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Review your bag, add an optional tip, and check out securely with Stripe.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <>
      <PageIntro
        description="Review your bag, add an optional tip, and check out securely."
        eyebrow="Checkout"
        title="Almost there"
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <CheckoutView />
      </section>
    </>
  );
}
