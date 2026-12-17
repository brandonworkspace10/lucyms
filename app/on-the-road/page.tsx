import { MailIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { PageIntro } from "@/components/page-intro";
import { SectionHeader } from "@/components/section-header";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { TourCalendar } from "@/components/tour-calendar";
import { buttonVariants } from "@/components/ui/button-variants";
import { getPastShows, getUpcomingShows, todayKey } from "@/content/shows";
import { site } from "@/content/site";
import { loadShows } from "@/lib/shows-store";

// Re-split upcoming vs. past shows hourly so dates roll into the archive on their own.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Calendar",
  description:
    "Upcoming Lucy Morningstar tour dates, tickets and RSVPs — plus an archive of past shows.",
  alternates: { canonical: "/on-the-road" },
};

export default async function OnTheRoadPage() {
  const now = new Date();
  const shows = await loadShows();
  const upcoming = getUpcomingShows(shows, now);
  const past = getPastShows(shows, now);

  const jsonLd = upcoming.map((show) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${site.name} at ${show.venue}`,
    startDate: show.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: show.venue,
      address: show.city,
    },
    performer: { "@type": "MusicGroup", name: site.name, url: site.url },
    ...(show.ticketUrl && {
      offers: {
        "@type": "Offer",
        url: show.ticketUrl,
        availability: "https://schema.org/InStock",
      },
    }),
  }));

  return (
    <>
      {jsonLd.length > 0 ? (
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          type="application/ld+json"
        />
      ) : null}
      <PageIntro
        description="Beach sets, small rooms and big festivals. Grab tickets, RSVP to free shows, and come say hi at the merch table."
        eyebrow="Calendar"
        title="Upcoming shows"
        tone="sun"
        waves
      />

      <SunAccentSurface aria-label="Upcoming shows">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <TourCalendar shows={[...past, ...upcoming]} today={todayKey(now)}>
            {upcoming.length > 0 ? (
              <ul className="flex flex-col gap-4">
                {upcoming.map((show, index) => (
                  <li key={show.id}>
                    <EventCard
                      featured={index === 0}
                      headingLevel="h2"
                      show={show}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-3xl bg-card p-6 text-lg ring-1 ring-border">
                No shows are announced right now. Follow Lucy on socials or{" "}
                <Link
                  className="font-semibold text-link underline underline-offset-4"
                  href="/booking"
                >
                  get in touch
                </Link>{" "}
                to book a date.
              </p>
            )}
          </TourCalendar>
        </div>
      </SunAccentSurface>

      <section
        aria-labelledby="book-title"
        className="bg-deep text-deep-foreground"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl" id="book-title">
              Want Lucy in your town?
            </h2>
            <p className="mt-2 text-deep-muted-foreground text-lg">
              Venues, festivals, private events and beach parties — let’s talk.
            </p>
          </div>
          <Link className={buttonVariants({ size: "xl" })} href="/booking">
            <MailIcon aria-hidden="true" />
            Booking inquiry
          </Link>
        </div>
      </section>

      {past.length > 0 ? (
        <section
          aria-labelledby="past-title"
          className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24"
        >
          <SectionHeader
            description="Thank you to every venue and every person who showed up."
            eyebrow="Archive"
            id="past-title"
            title="Past shows"
          />
          <details className="group mt-8 rounded-3xl bg-card ring-1 ring-border">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between rounded-3xl px-6 font-semibold focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              Show all {past.length} past shows
              <span
                aria-hidden="true"
                className="text-2xl transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <ul className="px-6 pb-4">
              {past.map((show) => (
                <li key={show.id}>
                  <EventCard show={show} variant="past" />
                </li>
              ))}
            </ul>
          </details>
        </section>
      ) : null}
    </>
  );
}
