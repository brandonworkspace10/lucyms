import {
  ArrowRightIcon,
  CalendarDaysIcon,
  ClapperboardIcon,
  HeadphonesIcon,
  PlayIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SpotifyEmbed } from "@/components/embeds/spotify-embed";
import { YouTubeEmbed } from "@/components/embeds/youtube-embed";
import { EventCard } from "@/components/event-card";
import { HeroVideo } from "@/components/hero-video";
import { ListenWaveBand } from "@/components/listen-wave-band";
import { Reveal } from "@/components/reveal";
import { SectionGlow } from "@/components/section-glow";
import { SectionHeader } from "@/components/section-header";
import { SectionWaveGlow } from "@/components/section-wave-glow";
import { SocialLinks } from "@/components/social-links";
import { VolumeFillTitle } from "@/components/volume-fill-title";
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

      {/* Hero — original dark video vignette (Explore/footer keep the new teal glow). */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-deep lg:min-h-[calc(100svh-4.5rem)]">
        <HeroVideo poster={heroMedia.poster} sources={heroMedia.sources} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: [
              "radial-gradient(125% 125% at 50% 10%, transparent 40%, color-mix(in oklch, var(--scrim) 78%, transparent) 100%)",
              "radial-gradient(70% 50% at 80% 70%, oklch(0.85 0.094 82 / 0.12), transparent 60%)",
            ].join(", "),
          }}
        />

        <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pb-20 lg:max-w-none lg:px-10 lg:pb-24 xl:px-16">
          <div className="max-w-3xl lg:max-w-4xl">
            <h1
              className="font-display text-[clamp(2.75rem,11vw,7rem)] text-balance text-deep-foreground leading-[0.92] tracking-tight [text-shadow:0_2px_24px_oklch(0.26_0.04_208/0.45)]"
              translate="no"
            >
              Lucy&nbsp;Morningstar
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-deep-foreground text-lg leading-relaxed sm:text-xl lg:text-2xl">
              {site.tagline}
            </p>
            <p className="mt-3 font-semibold text-deep-accent text-sm uppercase tracking-[0.16em]">
              Island reggae · Folk · Ska
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
        </div>
      </section>

      {/* Listen */}
      <section
        aria-label="Listen"
        className="relative scroll-mt-20 overflow-hidden bg-sun text-sun-foreground"
        id="listen"
      >
        <SectionGlow tone="sun" />
        <ListenWaveBand />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-coral-400/45 opacity-70 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          {/* Phone copy */}
          <Reveal className="md:hidden">
            <SectionHeader
              description="Sun-warmed reggae grooves, front-porch folk storytelling and a little ska kick — written in a van somewhere between New York and California."
              eyebrow="Listen"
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

          {/* Desktop: one line for both players */}
          <Reveal className="hidden md:block">
            <p className="mb-3 font-semibold text-brand text-sm uppercase tracking-[0.2em]">
              Listen
            </p>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
              <VolumeFillTitle>Listen to Lucy</VolumeFillTitle>
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Songs and videos in one place — press play on Spotify or YouTube.
            </p>
          </Reveal>

          {/* Phone: Spotify alone. Desktop: equal Spotify + YouTube frames. */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-6">
            <Reveal className="min-w-0 md:[&_a]:hidden" delay={0.08}>
              <p className="mb-3 hidden font-semibold text-muted-foreground text-xs uppercase tracking-[0.18em] md:block">
                Spotify
              </p>
              <SpotifyEmbed />
            </Reveal>
            <div className="hidden min-w-0 md:block">
              <Reveal delay={0.16}>
                <p className="mb-3 font-semibold text-muted-foreground text-xs uppercase tracking-[0.18em]">
                  YouTube
                </p>
                {video ? (
                  <YouTubeEmbed
                    className="aspect-auto h-[352px]"
                    title={video.title}
                    videoId={video.id}
                  />
                ) : (
                  <a
                    className={cn(
                      buttonVariants({ size: "xl" }),
                      "flex h-[352px] w-full rounded-2xl"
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
            </div>
          </div>
        </div>
      </section>

      {/* Latest video — phone only (desktop lives beside Spotify). */}
      <div className="md:hidden">
        <WaveDivider className="bg-sun text-gold-200" />
        <section
          aria-labelledby="video-title-mobile"
          className="relative overflow-hidden bg-gold-200"
        >
          <SectionGlow tone="gold" />
          <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <Reveal>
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
            <Reveal className="mt-8" delay={0.08}>
              <p className="mb-2 font-semibold text-brand text-sm uppercase tracking-[0.2em]">
                Latest video
              </p>
              <h2
                className="font-display text-3xl leading-[1.05] sm:text-4xl"
                id="video-title-mobile"
              >
                <VolumeFillTitle>Fresh from the channel</VolumeFillTitle>
              </h2>
              <a
                className={cn(buttonVariants({ variant: "outline" }), "mt-5")}
                href={`https://www.youtube.com/channel/${youtube.channelId}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                More on YouTube
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
              </a>
            </Reveal>
          </div>
        </section>
        <WaveDivider className="bg-gold-200 text-teal-50" />
      </div>

      <WaveDivider className="hidden bg-sun text-teal-50 md:block" />

      {/* Next show */}
      <section
        aria-labelledby="show-title"
        className="relative overflow-hidden bg-teal-50"
      >
        <SectionWaveGlow />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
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
              eyebrow="Calendar"
              id="show-title"
              title="Catch the next show"
            />
          </Reveal>
          <Reveal className="mt-10" delay={0.1}>
            {nextShow ? (
              <EventCard featured show={nextShow} />
            ) : (
              <p className="rounded-3xl bg-card/80 p-6 text-lg ring-1 ring-border backdrop-blur-sm">
                New dates are on the way. Follow Lucy on socials or check the{" "}
                <Link
                  className="font-semibold text-link underline underline-offset-4"
                  href="/on-the-road"
                >
                  calendar
                </Link>{" "}
                soon.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <WaveDivider className="bg-teal-50 text-deep" />

      {/* Film teaser */}
      <section
        aria-labelledby="film-title"
        className="relative isolate overflow-hidden bg-deep text-deep-foreground"
      >
        <SectionGlow tone="deep" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <Reveal className="order-2 lg:order-1">
            <SectionHeader
              description={
                film.published
                  ? film.logline
                  : "A new film project is taking shape around Lucy’s music and life on the road. Confirmed details will be shared when they are ready."
              }
              eyebrow="Upcoming Films"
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
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl bg-deep-raised ring-1 ring-deep-border">
                <SectionGlow tone="deep" />
                <span className="relative flex size-20 items-center justify-center rounded-full bg-deep text-deep-accent ring-1 ring-deep-border">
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
