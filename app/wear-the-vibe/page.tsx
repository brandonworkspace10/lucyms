import {
  ArrowUpRightIcon,
  HeartHandshakeIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductCard } from "@/components/product-card";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { buttonVariants } from "@/components/ui/button-variants";
import { products } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Merch",
  description:
    "Official Lucy Morningstar merch — tie-dye hoodies, sweatpants and sleeveless tees. Every purchase supports independent music.",
  alternates: { canonical: "/wear-the-vibe" },
};

const perks = [
  { icon: PackageCheckIcon, text: "High quality clothing — many sizes" },
  {
    icon: HeartHandshakeIcon,
    text: "Every purchase supports independent music",
  },
  {
    icon: ShieldCheckIcon,
    text: "Secure checkout through this site",
  },
];

export default function WearTheVibePage() {
  const storeUrl = site.printifyStoreUrl;
  return (
    <>
      <PageIntro
        description="Official Lucy Morningstar merch — hoodies, sweats, and sleeveless tees."
        eyebrow="Merch"
        title="Official merch"
        tone="sun"
        waves
      >
        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
          {perks.map((perk) => (
            <li className="flex items-center gap-2 font-medium" key={perk.text}>
              <perk.icon aria-hidden="true" className="size-5 text-brand" />
              {perk.text}
            </li>
          ))}
        </ul>
        {storeUrl ? (
          <a
            className={buttonVariants({
              size: "lg",
              className: "mt-8",
            })}
            href={storeUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Shop Lucy’s Printify Store
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
          </a>
        ) : null}
      </PageIntro>

      <SunAccentSurface aria-labelledby="store-title">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <h2 className="sr-only" id="store-title">
            Shop the collection
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.id}>
                <ProductCard priority={index < 3} product={product} />
              </li>
            ))}
          </ul>
        </div>
      </SunAccentSurface>
    </>
  );
}
