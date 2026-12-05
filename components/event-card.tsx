import { ArrowUpRightIcon, ClockIcon, MapPinIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { parseShowDate, type Show } from "@/content/shows";
import { cn } from "@/lib/utils";

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options });
const monthFmt = fmt({ month: "short" });
const dayFmt = fmt({ day: "numeric" });
const weekdayFmt = fmt({ weekday: "short" });
const fullFmt = fmt({
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

interface EventCardProps {
  show: Show;
  variant?: "upcoming" | "past";
  /** Highlight the next show with a badge. */
  featured?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

export function EventCard({
  show,
  variant = "upcoming",
  featured = false,
  headingLevel: Heading = "h3",
  className,
}: EventCardProps) {
  const date = parseShowDate(show.date);
  const past = variant === "past";

  if (past) {
    return (
      <article
        className={cn(
          "flex items-center gap-4 border-border border-b py-4 last:border-b-0",
          className
        )}
      >
        <time
          className="w-28 shrink-0 font-semibold text-muted-foreground text-sm tabular-nums"
          dateTime={show.date}
        >
          {fmt({ month: "short", day: "numeric", year: "numeric" }).format(
            date
          )}
        </time>
        <div className="min-w-0">
          <Heading className="truncate font-semibold">{show.venue}</Heading>
          <p className="text-muted-foreground text-sm">{show.city}</p>
        </div>
      </article>
    );
  }

  let action: { href: string; label: string; primary: boolean } | null = null;
  if (show.ticketUrl) {
    action = { href: show.ticketUrl, label: "Get tickets", primary: true };
  } else if (show.rsvpUrl) {
    action = { href: show.rsvpUrl, label: "RSVP", primary: false };
  }

  return (
    <article
      className={cn(
        "relative flex flex-col gap-5 rounded-3xl bg-card p-5 ring-1 ring-border sm:flex-row sm:items-center sm:gap-6 sm:p-6",
        featured && "ring-2 ring-primary",
        className
      )}
    >
      <time
        className="flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-deep py-3 text-deep-foreground"
        dateTime={show.date}
      >
        <span className="sr-only">{fullFmt.format(date)}</span>
        <span
          aria-hidden="true"
          className="font-semibold text-deep-accent text-xs uppercase tracking-widest"
        >
          {monthFmt.format(date)}
        </span>
        <span aria-hidden="true" className="font-display text-4xl leading-none">
          {dayFmt.format(date)}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 text-deep-muted-foreground text-xs"
        >
          {weekdayFmt.format(date)}
        </span>
      </time>

      <div className="min-w-0 flex-1">
        {featured ? (
          <p className="mb-2 inline-flex rounded-full bg-status-info px-3 py-0.5 font-bold text-status-info-foreground text-xs uppercase tracking-wider">
            Next show
          </p>
        ) : null}
        <Heading className="font-semibold text-xl leading-snug">
          {show.venue}
        </Heading>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon aria-hidden="true" className="size-4" />
            {show.city}
          </span>
          {show.time ? (
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon aria-hidden="true" className="size-4" />
              {show.time}
            </span>
          ) : null}
        </p>
        {show.note ? <p className="mt-2 text-sm">{show.note}</p> : null}
      </div>

      <div className="sm:shrink-0">
        {action ? (
          <a
            className={cn(
              buttonVariants({
                variant: action.primary && featured ? "default" : "outline",
                size: "lg",
              }),
              "w-full sm:w-auto"
            )}
            href={action.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            {action.label}
            <span className="sr-only">
              {` for ${show.venue}, ${show.city} (opens in a new tab)`}
            </span>
            <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
          </a>
        ) : (
          <p className="rounded-full bg-muted px-4 py-2.5 text-center font-medium text-muted-foreground text-sm">
            Ticket details coming soon
          </p>
        )}
      </div>
    </article>
  );
}
