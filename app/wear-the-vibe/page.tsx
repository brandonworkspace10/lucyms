import {
  ArrowUpRightIcon,
  HeartHandshakeIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductCard } from "@/components/product-card";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { buttonVariants } from "@/components/ui/button-variants";
import { site } from "@/content/site";
import { getMerch } from "@/lib/printful";

export const metadata: Metadata = {
  title: "Merch",
  description:
    "Official Lucy Morningstar merch. Every purchase supports independent music.",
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

// Re-pull products from Printful at most once an hour.
export const revalidate = 3600;

export default async function WearTheVibePage() {
  const storeUrl = site.printifyStoreUrl;
  const products = await getMerch();
  return (
    <>
      <PageIntro
        description="Official Lucy Morningstar merch, printed to order."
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
          {products.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <li key={product.id}>
                  <ProductCard priority={index < 3} product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-4xl bg-deep p-7 text-deep-foreground sm:p-10">
              <ShoppingBagIcon
                aria-hidden="true"
                className="size-10"
                style={{ color: "#e07a30" }}
              />
              <h2 className="mt-5 font-display text-4xl">
                New merch is on the way
              </h2>
              <p className="mt-3 max-w-2xl text-deep-muted-foreground text-lg leading-relaxed">
                The shop is being restocked. Check back soon, or follow Lucy for
                drops.
              </p>
            </div>
          )}
        </div>
      </SunAccentSurface>
    </>
  );
}
