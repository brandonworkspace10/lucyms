import { HeartHandshakeIcon, PackageIcon, SparklesIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductCard } from "@/components/product-card";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Wear the Vibe",
  description:
    "Official Lucy Morningstar merch — tie-dye hoodies, sweatpants and sleeveless tees. Every purchase supports independent music.",
  alternates: { canonical: "/wear-the-vibe" },
};

// TODO: Confirm these promises match the real fulfillment setup.
const perks = [
  { icon: SparklesIcon, text: "Each tie-dye piece is one of a kind" },
  {
    icon: HeartHandshakeIcon,
    text: "Every purchase supports independent music",
  },
  { icon: PackageIcon, text: "Ships from the road in 5–7 days" },
];

export default function WearTheVibePage() {
  return (
    <>
      <PageIntro
        description="Hand-dyed sunshine you can wear. Pick your size, add to your bag, and check out when you’re ready."
        eyebrow="Wear the Vibe"
        title="Official merch"
      >
        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
          {perks.map((perk) => (
            <li className="flex items-center gap-2 font-medium" key={perk.text}>
              <perk.icon aria-hidden="true" className="size-5 text-brand" />
              {perk.text}
            </li>
          ))}
        </ul>
      </PageIntro>

      <section
        aria-label="Products"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24"
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <li key={product.id}>
              <ProductCard priority={index < 2} product={product} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
