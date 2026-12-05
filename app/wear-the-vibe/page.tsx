import {
  ArrowUpRightIcon,
  BellIcon,
  HeartHandshakeIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { SignupForm } from "@/components/forms/signup-form";
import { MerchRail } from "@/components/merch-rail";
import { PageIntro } from "@/components/page-intro";
import { buttonVariants } from "@/components/ui/button-variants";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Wear the Vibe",
  description:
    "Official Lucy Morningstar merch — tie-dye hoodies, sweatpants and sleeveless tees. Every purchase supports independent music.",
  alternates: { canonical: "/wear-the-vibe" },
};

const perks = [
  { icon: PackageCheckIcon, text: "Made to order by Printify" },
  {
    icon: HeartHandshakeIcon,
    text: "Every purchase supports independent music",
  },
  {
    icon: ShieldCheckIcon,
    text: "Secure checkout and shipping through Printify",
  },
];

export default function WearTheVibePage() {
  const storeUrl = site.printifyStoreUrl;
  return (
    <>
      <PageIntro
        description="Sun-soaked Lucy Morningstar merch, made to order and fulfilled by Printify."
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
        aria-labelledby="store-title"
        className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:pb-24"
      >
        {storeUrl ? null : <MerchRail className="mb-8" />}
        <div className="relative overflow-hidden rounded-4xl bg-card p-6 shadow-card ring-1 ring-border sm:p-10">
          <div
            aria-hidden="true"
            className="tie-dye absolute -top-24 -right-20 size-64 animate-tie-dye rounded-full opacity-20 blur-3xl"
          />
          <div className="relative max-w-2xl">
            {storeUrl ? (
              <>
                <p className="font-semibold text-brand text-sm uppercase tracking-[0.18em]">
                  The shop is open
                </p>
                <h2
                  className="mt-3 font-display text-4xl sm:text-5xl"
                  id="store-title"
                >
                  Wear the good energy
                </h2>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Browse available colors, sizes, and current shipping options
                  in Lucy’s official Printify store.
                </p>
                <a
                  className={buttonVariants({
                    size: "xl",
                    className: "mt-7",
                  })}
                  href={storeUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Shop Lucy’s Printify Store
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
                </a>
              </>
            ) : (
              <>
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <BellIcon aria-hidden="true" className="size-6" />
                </span>
                <p className="mt-5 font-semibold text-brand text-sm uppercase tracking-[0.18em]">
                  Shop opening soon
                </p>
                <h2
                  className="mt-3 font-display text-4xl sm:text-5xl"
                  id="store-title"
                >
                  The next merch drop is taking shape
                </h2>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Lucy’s official Printify store is being prepared now. Join the
                  road crew and you’ll hear when the first pieces go live.
                </p>
                <SignupForm
                  buttonLabel="Tell me when it opens"
                  className="mt-7 max-w-xl"
                  helperText="Merch news, new music, and tour dates. Unsubscribe anytime."
                  list="newsletter"
                />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
