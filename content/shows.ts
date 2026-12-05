import data from "./shows.json";

export interface Show {
  id: string;
  /** Draft entries never render publicly. */
  published?: boolean;
  /** YYYY-MM-DD, interpreted as the show's local calendar date. */
  date: string;
  /** IANA timezone for deciding when the show moves to the archive. */
  timeZone?: string;
  time?: string;
  venue: string;
  city: string;
  ticketUrl?: string;
  rsvpUrl?: string;
  note?: string;
}

const shows: Show[] = data.shows;

export function getPublishedShows() {
  return shows.filter((show) => show.published !== false);
}

export function todayKey(now = new Date(), timeZone = "America/Los_Angeles") {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
  }).format(now);
}

export function getUpcomingShows(now?: Date) {
  return getPublishedShows()
    .filter(
      (show) =>
        show.date >= todayKey(now, show.timeZone ?? "America/Los_Angeles")
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPastShows(now?: Date) {
  return getPublishedShows()
    .filter(
      (show) =>
        show.date < todayKey(now, show.timeZone ?? "America/Los_Angeles")
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNextShow(now?: Date) {
  return getUpcomingShows(now)[0];
}

export function parseShowDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}
