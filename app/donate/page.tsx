import { HeartHandshakeIcon } from "lucide-react";
import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { buttonVariants } from "@/components/ui/button-variants";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Lucy Morningstar's independent music on Patreon.",
  alternates: { canonical: "/donate" },
};

export default function DonatePage() {
  return (
    <>
      <PageIntro
        description="Lucy is fully independent: no label, just fans. Your support pays for studio time, gas for the van and the next record."
        eyebrow="Donate"
        title="Support the music"
        tone="sun"
        waves
      />
      <SunAccentSurface aria-label="Support Lucy">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="flex flex-col gap-6 rounded-4xl bg-deep p-7 text-deep-foreground sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-start gap-5">
              <HeartHandshakeIcon
                aria-hidden="true"
                className="size-10 shrink-0"
                style={{ color: "#e07a30" }}
              />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl">
                  Join Lucy on Patreon
                </h2>
                <p className="mt-2 max-w-xl text-deep-muted-foreground text-lg leading-relaxed">
                  Monthly supporters keep new songs coming and get closer to the
                  journey.
                </p>
              </div>
            </div>
            {site.patreonUrl ? (
              <a
                className={buttonVariants({ size: "xl", variant: "onDeep" })}
                href={site.patreonUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Support on Patreon
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className={`${buttonVariants({ size: "xl", variant: "onDeep" })} pointer-events-none opacity-60`}
              >
                Patreon link coming soon
              </span>
            )}
          </div>
        </div>
      </SunAccentSurface>
    </>
  );
}
