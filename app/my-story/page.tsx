import { ArrowRightIcon, MapPinIcon, MusicIcon, SunIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buttonVariants } from "@/components/ui/button-variants";

export const metadata: Metadata = {
  title: "My Story",
  description:
    "From New York to California by van: how Lucy Morningstar found her sound in island reggae, folk and ska.",
  alternates: { canonical: "/my-story" },
};

const chapters = [
  {
    icon: MapPinIcon,
    eyebrow: "New York",
    title: "Where the songs started",
    body: "Lucy’s journey begins in New York, where songwriting became a way to turn restless energy into connection. Those East Coast roots still shape the honesty and storytelling in every song.",
  },
  {
    icon: SunIcon,
    eyebrow: "The van years",
    title: "Home is wherever we park it",
    body: "She took the music across the country while living out of a van. The road became home, the stage changed night after night, and every mile added another rhythm, story, and reason to keep going.",
  },
  {
    icon: MusicIcon,
    eyebrow: "California",
    title: "Finding the sound",
    body: "California opened a new chapter and brought the sound into focus: island reggae warmth, folk storytelling, and the bright upstroke of ska. It is music built to lift a room and bring people together.",
  },
];

export default function MyStoryPage() {
  return (
    <>
      <PageIntro
        description="An East Coast songwriter, a van, and the long way to the Pacific."
        eyebrow="My Story"
        title="Coast to coast, one sunset at a time"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-deep px-6 py-10 text-deep-foreground sm:px-10">
            <div
              aria-hidden="true"
              className="tie-dye absolute -top-32 left-1/2 size-80 -translate-x-1/2 animate-tie-dye rounded-full opacity-20 blur-3xl"
            />
            <div className="relative grid items-center gap-5 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <p className="font-display text-3xl">New York</p>
              <ArrowRightIcon
                aria-hidden="true"
                className="mx-auto size-6 rotate-90 text-deep-accent sm:rotate-0"
              />
              <p className="font-display text-3xl">On the road</p>
              <ArrowRightIcon
                aria-hidden="true"
                className="mx-auto size-6 rotate-90 text-deep-accent sm:rotate-0"
              />
              <p className="font-display text-3xl">California</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        aria-label="Lucy's journey"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-8">
          {chapters.map((chapter, index) => (
            <li key={chapter.title}>
              <Reveal className="h-full" delay={index * 0.08}>
                <article className="flex h-full flex-col gap-4 rounded-3xl bg-card p-6 ring-1 ring-border sm:p-8">
                  <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-brand">
                    <chapter.icon aria-hidden="true" className="size-6" />
                  </span>
                  <p className="font-semibold text-brand text-sm uppercase tracking-[0.2em]">
                    <span className="sr-only">Chapter {index + 1}: </span>
                    {chapter.eyebrow}
                  </p>
                  <h2 className="font-display text-3xl leading-tight">
                    {chapter.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {chapter.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="message-title"
        className="bg-deep text-deep-foreground"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <SectionHeader
              eyebrow="The sound & the message"
              id="message-title"
              title="Music that lifts you up"
              tone="deep"
            />
          </Reveal>
          <Reveal
            className="flex flex-col gap-5 text-deep-muted-foreground text-lg leading-relaxed"
            delay={0.1}
          >
            <p>
              Lucy’s music carries a simple invitation: find the joy that is
              still here, share it, and keep moving. Laid-back grooves meet
              honest stories and choruses made for a room to sing together.
            </p>
            <p>
              Whether the setting is a small room or an outdoor stage, the
              message stays warm, free-spirited, and grounded in community.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link
                className={buttonVariants({ size: "xl" })}
                href="/on-the-road"
              >
                See her live
                <ArrowRightIcon aria-hidden="true" />
              </Link>
              <Link
                className={buttonVariants({ size: "xl", variant: "onDeep" })}
                href="/booking"
              >
                Book Lucy
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
