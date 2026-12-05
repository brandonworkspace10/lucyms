import { BellRingIcon, CalendarIcon, MapPinIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { YouTubeEmbed } from "@/components/embeds/youtube-embed";
import { SignupForm } from "@/components/forms/signup-form";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { film } from "@/content/film";

export const metadata: Metadata = {
  title: "The Film",
  description: `${film.title} — ${film.logline} Watch the trailer and get notified about screenings.`,
  alternates: { canonical: "/the-film" },
};

export default function TheFilmPage() {
  return (
    <>
      <section
        aria-labelledby="film-hero-title"
        className="bg-deep text-deep-foreground"
      >
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:pb-24">
          <SectionHeader
            as="h1"
            description={film.logline}
            eyebrow="The Film"
            id="film-hero-title"
            title={film.title}
            tone="deep"
          />
          <div className="mt-10">
            {film.trailerYouTubeId ? (
              <YouTubeEmbed
                className="rounded-3xl"
                title={`${film.title} — official trailer`}
                videoId={film.trailerYouTubeId}
              />
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-3xl ring-1 ring-deep-border">
                <Image
                  alt={film.poster.alt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1280px) 1232px, 100vw"
                  src={film.poster.src}
                />
                <p className="absolute top-4 left-4 rounded-full bg-highlight px-4 py-1.5 font-bold text-highlight-foreground text-sm uppercase tracking-wider">
                  Trailer coming soon
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:py-24">
        <Reveal>
          <SectionHeader eyebrow="Synopsis" title="The story" />
          <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed">
            {film.synopsis.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {film.details.map((detail) => (
              <div className="rounded-2xl bg-muted p-4" key={detail.label}>
                <dt className="font-semibold text-muted-foreground text-sm uppercase tracking-wider">
                  {detail.label}
                </dt>
                <dd className="mt-1 font-semibold">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="flex flex-col gap-6" delay={0.1}>
          <section
            aria-labelledby="screenings-title"
            className="rounded-3xl bg-card p-6 ring-1 ring-border"
          >
            <h2 className="font-display text-2xl" id="screenings-title">
              Release & screenings
            </h2>
            <ul className="mt-4 flex flex-col divide-y divide-border">
              {film.screenings.map((screening) => (
                <li
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0"
                  key={screening.id}
                >
                  <p className="font-semibold">{screening.event}</p>
                  <p className="flex items-center gap-2 text-muted-foreground text-sm">
                    <CalendarIcon aria-hidden="true" className="size-4" />
                    {screening.date}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPinIcon aria-hidden="true" className="size-4" />
                    {screening.location}
                  </p>
                  {screening.url ? (
                    <a
                      className="mt-1 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4"
                      href={screening.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Tickets & info
                      <span className="sr-only">
                        {" "}
                        for {screening.event} (opens in a new tab)
                      </span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="notify-title"
            className="relative overflow-hidden rounded-3xl bg-deep p-6 text-deep-foreground"
          >
            <div
              aria-hidden="true"
              className="tie-dye absolute -top-16 -right-16 size-40 animate-tie-dye rounded-full opacity-50 blur-2xl"
            />
            <BellRingIcon
              aria-hidden="true"
              className="relative size-8 text-deep-accent"
            />
            <h2
              className="relative mt-3 font-display text-2xl"
              id="notify-title"
            >
              Get notified
            </h2>
            <p className="relative mt-2 text-deep-muted-foreground">
              Be the first to know about the release, streaming and screenings
              near you. Just one email when it matters.
            </p>
            <SignupForm
              buttonLabel="Notify me"
              className="relative mt-5"
              list="film"
              tone="deep"
            />
          </section>
        </Reveal>
      </section>
    </>
  );
}
