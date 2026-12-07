import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CrossfadeBandVideo } from "@/components/crossfade-band-video";
import { Reveal } from "@/components/reveal";
import { SectionGlow } from "@/components/section-glow";
import { WaveDivider } from "@/components/wave-divider";
import { buttonVariants } from "@/components/ui/button-variants";
import { storyClips } from "@/content/gallery";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "My Story",
  description:
    "Island reggae, folk and ska from the van — Lucy Morningstar’s road from New York to California.",
  alternates: { canonical: "/my-story" },
};

const story = [
  "Island Reggae meets Folk & Ska in the passionate music of Lucy Morningstar. Her energy and spirit have connected her with musicians and fans alike who cherish her non-conformity and authentic sound.",
  "Getting out of New York and seeing what California life was all about inspired this East Coast native to travel the country over a decade ago — performing regularly while living out of a van.",
  "Soothing and awakening all at once, people describe Lucy Morningstar and her soulful reggae music as fun, catchy, and bound to spark joy in your heart — making you wanna dance. Melodic, improvisational and uplifting, the songs tell stories about the trials and tribulations we encounter on our way.",
  "Lucy’s multi-instrumental productions and recognizable sound have become a sought-after resource and the foundation of her career as an artist. Performing live and bringing people together are what it’s all about, and Lucy Morningstar Band features musicians who care deeply about the message in the music.",
  "That feeling is what speaks through the instrumentation and vocals — making every concert a unique, memorable experience.",
] as const;

export default function MyStoryPage() {
  return (
    <>
      {/* Road band — full-bleed wide, shorter vertically than a full hero */}
      <section className="relative isolate flex aspect-[2.35/1] max-h-[22rem] min-h-[12rem] w-full items-end overflow-hidden bg-deep sm:max-h-[26rem] sm:min-h-[16rem]">
        <CrossfadeBandVideo
          clips={storyClips}
          fadeMs={1400}
          objectPosition="center 72%"
        />
        {/* Light bottom scrim only — keep the clip clean, text still readable. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-gradient-to-t from-scrim/55 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 sm:pb-7">
          <p className="font-semibold text-deep-accent text-sm uppercase tracking-[0.2em]">
            My Story
          </p>
          <h1
            className="mt-1.5 max-w-3xl font-display text-balance text-deep-foreground text-[clamp(1.75rem,5vw,3.25rem)] leading-[0.95] [text-shadow:0_1px_12px_oklch(0.26_0.032_204.3/0.35)]"
            translate="no"
          >
            From the van to the shore
          </h1>
        </div>
      </section>

      <WaveDivider className="bg-deep text-sun" />

      <section className="relative overflow-hidden bg-sun text-sun-foreground">
        <SectionGlow tone="sun" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-7 text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              {story.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row" delay={0.1}>
            <Link className={buttonVariants({ size: "xl" })} href="/on-the-road">
              See her live
              <ArrowRightIcon aria-hidden="true" />
            </Link>
            <Link
              className={cn(buttonVariants({ size: "xl", variant: "outline" }))}
              href="/#listen"
            >
              Listen now
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
