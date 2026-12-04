import { ArrowRightIcon, MapPinIcon, MusicIcon, SunIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buttonVariants } from "@/components/ui/button-variants";
import { bandPhoto } from "@/content/gallery";

export const metadata: Metadata = {
  title: "My Story",
  description:
    "From New York to California by van: how Lucy Morningstar found her sound in island reggae, folk and ska.",
  alternates: { canonical: "/my-story" },
};

// TODO: Replace the placeholder story copy below with Lucy's real biography.
const chapters = [
  {
    icon: MapPinIcon,
    eyebrow: "New York",
    title: "Where the songs started",
    body: "TODO: Real copy. Lucy grew up on the East Coast with a hand-me-down guitar and a stack of her parents’ reggae records. Open mics in the city taught her how to win over a room — and that she wanted more sky than the skyline could give her.",
  },
  {
    icon: SunIcon,
    eyebrow: "The van years",
    title: "Home is wherever we park it",
    body: "TODO: Real copy. One converted van, a lot of coffee and years of touring the country. Basement shows, beach bonfires, festival stages and more than a few breakdowns on the shoulder of the highway — every mile ended up in a song.",
  },
  {
    icon: MusicIcon,
    eyebrow: "California",
    title: "Finding the sound",
    body: "TODO: Real copy. Somewhere along the Pacific Coast Highway, the pieces clicked: island reggae rhythms, folk storytelling and the bright upstroke of ska. The result is music made to lift people up and get them moving.",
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
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-muted">
              <Image
                alt={bandPhoto.alt}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1280px) 1232px, 100vw"
                src={bandPhoto.src}
              />
            </div>
            <figcaption className="mt-3 text-muted-foreground text-sm">
              {/* TODO: Name the band members and where the photo was taken. */}
              Lucy and the band — TODO: names and location.
            </figcaption>
          </figure>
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
              TODO: Real copy. Lucy’s songs are about choosing joy on purpose —
              about community, gratitude and the freedom of the open road. The
              grooves are laid-back, the choruses are made for singing along,
              and every show ends with strangers dancing like old friends.
            </p>
            <blockquote className="border-deep-accent border-l-4 pl-5 font-display text-2xl text-deep-foreground leading-snug">
              “TODO: A short quote from Lucy about why she makes music.”
            </blockquote>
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
