import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CrossfadeBandVideo } from "@/components/crossfade-band-video";
import { Reveal } from "@/components/reveal";
import { SectionGlow } from "@/components/section-glow";
import { buttonVariants } from "@/components/ui/button-variants";
import { WaveDivider } from "@/components/wave-divider";
import { storyClips } from "@/content/gallery";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Musician, singer-songwriter, entertainer and actress — Lucy Morningstar’s journey from the East Coast to Maui and around the world.",
  alternates: { canonical: "/about-me" },
};

const intro = [
  "Some people find their rhythm in one place. Lucy Morningstar has found hers all over the world.",
  "A musician, singer-songwriter, entertainer, actress, and creative soul, Lucy has built her journey around a love of music, adventure, and the excitement of never quite knowing what comes next.",
  "Her story has taken her from the East Coast to the Hawaiian Islands, where she founded Lucy Morningstar Band and performed throughout Maui and Oahu. Inspired by island life, reggae rhythms, tropical folk, ska, rock, and world music, she developed a sound that brings together a little sunshine, a little soul, and a lot of personality. Three of the original musicians who started the band with her still call Maui home, keeping those island roots close no matter where the road leads.",
  "Since then, the music has carried her much farther. From the beaches of Hawaii to performances in Brazil, Jamaica, and Europe, and across the United States, Lucy has embraced the adventure of sharing her music with different audiences and cultures.",
  "These days, she’s back on the road, performing Coast to Coast, introducing new audiences to her music, and setting her sights on bigger tours and new destinations. It’s all about the connections, the experiences, and growing a following that genuinely loves what she creates.",
] as const;

const beyond = [
  "Lucy has a natural love for entertaining and bringing people together. Whether it’s a lively private party, a wedding, a corporate event, a festival, or a special celebration, she brings music, energy, and personality to the occasion. From intimate acoustic performances to full-band entertainment and customized event experiences, she loves creating those moments people talk about long after the party is over.",
  "And because sitting still has never really been her thing, there’s also a world of film and production in the mix.",
  "Lucy has expanded into acting and creative production, exploring storytelling both in front of and behind the camera. She’s currently working on a new film project, adding another exciting dimension to her creative life. Details coming soon… stay tuned!",
  "Whether she’s picking up an instrument, stepping onto a stage, traveling to her next destination, entertaining a crowd, or bringing a new creative idea to life, Lucy is always discovering another way to express herself.",
  "From island beginnings to international adventures, from live music to the world of film, she’s creating a journey that’s entirely her own.",
  "The music is playing. The next adventure is waiting. And there’s always something new around the corner.",
] as const;

export default function AboutMePage() {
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
            About Me
          </p>
          <h1
            className="mt-1.5 max-w-3xl text-balance font-display text-[clamp(1.75rem,5vw,3.25rem)] text-deep-foreground leading-[0.95] [text-shadow:0_1px_12px_oklch(0.26_0.032_204.3/0.35)]"
            translate="no"
          >
            Lucy Morningstar
          </h1>
          <p className="mt-2 font-semibold text-deep-foreground text-sm uppercase tracking-[0.2em] [text-shadow:0_1px_12px_oklch(0.26_0.032_204.3/0.35)] sm:text-base">
            Music • Entertainment • Film • Adventure
          </p>
        </div>
      </section>

      <WaveDivider className="bg-deep text-sun" />

      <section className="relative overflow-hidden bg-sun text-sun-foreground">
        <SectionGlow tone="sun" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
          <Reveal>
            <p className="text-balance font-display text-3xl leading-tight sm:text-4xl">
              Following the music, chasing the sunshine, and making life a
              little more interesting along the way.
            </p>
            <div className="mt-10 flex flex-col gap-7 text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              {intro.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <h2 className="font-display text-3xl uppercase tracking-wide sm:text-4xl">
              The music is only the beginning.
            </h2>
            <div className="mt-8 flex flex-col gap-7 text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              {beyond.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-12 font-display text-3xl sm:text-4xl">
              Welcome to the world of Lucy Morningstar.
            </p>
            <p className="mt-3 font-semibold text-lg sm:text-xl">
              Stay curious. Stay tuned. Enjoy the ride.
            </p>
          </Reveal>

          <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row" delay={0.1}>
            <Link
              className={buttonVariants({ size: "xl" })}
              href="/on-the-road"
            >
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
