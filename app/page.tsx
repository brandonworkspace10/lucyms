import {
  ArrowRightIcon,
  BellIcon,
  CalendarDaysIcon,
  ClapperboardIcon,
  HeadphonesIcon,
  PlayIcon,
  ShoppingBagIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SpotifyEmbed } from "@/components/embeds/spotify-embed";
import { YouTubeEmbed } from "@/components/embeds/youtube-embed";
import { EventCard } from "@/components/event-card";
import { HeroVideo } from "@/components/hero-video";
import { Reveal } from "@/components/reveal";
import { SandDrift } from "@/components/sand-drift";
import { SectionHeader } from "@/components/section-header";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button-variants";
import { WaveDivider } from "@/components/wave-divider";
import { film } from "@/content/film";
import { heroMedia } from "@/content/gallery";
import { getNextShow } from "@/content/shows";
import { site, socials, youtube } from "@/content/site";
import { cn } from "@/lib/utils";
import { getLatestVideo } from "@/lib/youtube";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Island Reggae, Folk & Ska` },
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const video = await getLatestVideo();
  const nextShow = getNextShow();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: site.name,
    url: site.url,
    description: site.description,
    genre: ["Reggae", "Folk", "Ska"],
    image: `${site.url}/opengraph-image`,
    sameAs: socials.map((social) => social.href),
  };

  return (
    <>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />

      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-deep lg:min-h-[calc(100svh-4.5rem)]">
        <HeroVideo poster={heroMedia.poster} sources={heroMedia.sources} />
        {/* Keep text readable up top, but ease the bottom out of teal toward sand. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-sun/30 via-scrim/45 to-scrim/10 sm:via-scrim/35 sm:to-scrim/0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-scrim/55 via-scrim/15 to-transparent sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent via-sun/55 to-sun sm:h-52"
        />
        <div
          aria-hidden="true"
          className="tie-dye absolute -top-24 -right-24 -z-10 size-80 animate-drift rounded-full opacity-40 mix-blend-soft-light blur-2xl"
        />

        <div className="mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 sm:pb-24 lg:pb-28">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-scrim/70 px-4 py-1.5 font-semibold text-deep-accent text-sm uppercase tracking-[0.14em] sm:tracking-[0.2em]">
            Island reggae · Folk · Ska
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,12vw,6rem)] text-deep-foreground leading-[0.95] [text-shadow:0_2px_24px_oklch(0.26_0.04_208/0.45)]">
            Lucy Morningstar
          </h1>
          <p className="mt-5 max-w-xl text-deep-foreground text-xl leading-relaxed sm:text-2xl">
            {site.tagline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className={buttonVariants({ size: "xl" })} href="#listen">
              <HeadphonesIcon aria-hidden="true" />
              Listen Now
            </a>
            <Link
              className={buttonVariants({ size: "xl", variant: "onDeep" })}
              href="/on-the-road"
            >
              <CalendarDaysIcon aria-hidden="true" />
              See Her Live
            </Link>
          </div>
        </div>
      </section>

      <SandDrift />

      {/* Listen */}
      <section
        aria-labelledby="listen-title"
        className="relative -mt-10 scroll-mt-20 overflow-hidden bg-sun text-sun-foreground sm:-mt-14"
        id="listen"
      >
        <div
          aria-hidden="true"
          className="tie-dye pointer-events-none absolute -top-32 -left-24 size-72 animate-tie-dye rounded-full opacity-25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-hibiscus-100 opacity-50 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-24">
          <Reveal>
            <SectionHeader
              description="Sun-warmed reggae grooves, front-porch folk storytelling and a little ska kick — written in a van somewhere between New York and California."
              eyebrow="Listen"
              id="listen-title"
              title="Press play on summer"
            />
            <SocialLinks
              className="mt-6 -ml-2"
              links={socials.filter((s) =>
                ["spotify", "bandcamp", "youtube"].includes(s.icon)
              )}
              showLabels
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SpotifyEmbed />
          </Reveal>
        </div>
      </section>

      <WaveDivider className="bg-sun text-background" />

      {/* Latest video */}
      <section
        aria-labelledby="video-title"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <Reveal>
          <SectionHeader
            action={
              <a
                className={buttonVariants({ variant: "outline", size: "lg" })}
                href={`https://www.youtube.com/channel/${youtube.channelId}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                More on YouTube
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </a>
            }
            eyebrow="Latest video"
            id="video-title"
            title="Fresh from the channel"
          />
        </Reveal>
        <Reveal className="mt-10" delay={0.1}>
          {video ? (
            <YouTubeEmbed title={video.title} videoId={video.id} />
          ) : (
            <a
              className={cn(
                buttonVariants({ size: "xl" }),
                "aspect-video h-auto w-full rounded-2xl"
              )}
              href={`https://www.youtube.com/channel/${youtube.channelId}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <PlayIcon aria-hidden="true" /> Watch on YouTube
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </Reveal>
      </section>

      <WaveDivider className="bg-background text-muted" />

      {/* Featured merch */}
      <section aria-labelledby="merch-title" className="bg-muted">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <Reveal>
            <SectionHeader
              action={
                site.printifyStoreUrl ? (
                  <a
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                    })}
                    href={site.printifyStoreUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Shop on Printify
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
                  </a>
                ) : (
                  <Link
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                    })}
                    href="/wear-the-vibe"
                  >
                    Get shop updates
                    <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
                  </Link>
                )
              }
              description={
                site.printifyStoreUrl
                  ? "Made-to-order pieces for long drives, sunny stages, and keeping independent music moving."
                  : "Lucy’s official Printify store is taking shape. Join the road crew to hear when it opens."
              }
              eyebrow="Wear the vibe"
              id="merch-title"
              title={
                site.printifyStoreUrl
                  ? "Merch with good energy"
                  : "The shop is almost here"
              }
            />
          </Reveal>
          <Reveal className="mt-10" delay={0.08}>
            <div className="relative overflow-hidden rounded-4xl bg-deep p-6 text-deep-foreground sm:p-9">
              <div
                aria-hidden="true"
                className="tie-dye absolute -right-20 -bottom-28 size-72 animate-tie-dye rounded-full opacity-25 blur-3xl"
              />
              <div className="relative flex max-w-2xl items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-deep-raised text-deep-accent">
                  {site.printifyStoreUrl ? (
                    <ShoppingBagIcon aria-hidden="true" className="size-6" />
                  ) : (
                    <BellIcon aria-hidden="true" className="size-6" />
                  )}
                </span>
                <div>
                  <h3 className="font-display text-2xl">
                    {site.printifyStoreUrl
                      ? "Printed and fulfilled by Printify"
                      : "First look for the road crew"}
                  </h3>
                  <p className="mt-2 text-deep-muted-foreground">
                    {site.printifyStoreUrl
                      ? "Printify handles secure checkout, current sizing, and shipping details."
                      : "No placeholder products or surprise shipping. The real collection will appear when it is ready to order."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WaveDivider className="bg-muted text-background" />

      {/* Next show */}
      <section
        aria-labelledby="show-title"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <Reveal>
          <SectionHeader
            action={
              <Link
                className={buttonVariants({ variant: "outline", size: "lg" })}
                href="/on-the-road"
              >
                All tour dates
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </Link>
            }
            eyebrow="On the road"
            id="show-title"
            title="Catch the next show"
          />
        </Reveal>
        <Reveal className="mt-10" delay={0.1}>
          {nextShow ? (
            <EventCard featured show={nextShow} />
          ) : (
            <p className="rounded-3xl bg-card p-6 text-lg ring-1 ring-border">
              New dates are on the way.{" "}
              <a
                className="font-semibold text-link underline underline-offset-4"
                href="#newsletter"
              >
                Join the newsletter below
              </a>{" "}
              to hear first.
            </p>
          )}
        </Reveal>
      </section>

      <WaveDivider className="bg-background text-deep" />

      {/* Film teaser */}
      <section
        aria-labelledby="film-title"
        className="relative isolate overflow-hidden bg-deep text-deep-foreground"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <Reveal className="order-2 lg:order-1">
            <SectionHeader
              description={
                film.published
                  ? film.logline
                  : "A new film project is taking shape around Lucy’s music and life on the road. Confirmed details will be shared when they are ready."
              }
              eyebrow="The film"
              id="film-title"
              title={
                film.published ? film.title : "The story is still unfolding"
              }
              tone="deep"
            />
            <Link
              className={cn(buttonVariants({ size: "xl" }), "mt-8")}
              href="/the-film"
            >
              {film.published ? "Watch the trailer" : "Get film updates"}
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={0.1}>
            {film.published ? (
              <div className="relative aspect-video overflow-hidden rounded-3xl ring-1 ring-deep-border">
                <Image
                  alt={film.poster.alt}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  src={film.poster.src}
                />
              </div>
            ) : (
              <div className="tie-dye relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl ring-1 ring-deep-border">
                <span className="flex size-20 items-center justify-center rounded-full bg-scrim/80 text-deep-accent backdrop-blur-sm">
                  <ClapperboardIcon aria-hidden="true" className="size-10" />
                </span>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
