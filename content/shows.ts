/**
 * Show types and pure helpers. The shows themselves are edited by Lucy at
 * /admin and stored in Vercel Blob — load them with `loadShows()` from
 * `@/lib/shows-store`.
 */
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

export const DEFAULT_TIME_ZONE = "America/Los_Angeles";

export const showTimeZones = [
  { value: "America/New_York", label: "Eastern (New York, Miami)" },
  { value: "America/Chicago", label: "Central (Chicago, Austin)" },
  { value: "America/Denver", label: "Mountain (Denver)" },
  { value: "America/Phoenix", label: "Arizona (Phoenix)" },
  { value: "America/Los_Angeles", label: "Pacific (LA, San Diego)" },
  { value: "America/Anchorage", label: "Alaska" },
  { value: "Pacific/Honolulu", label: "Hawaii (Maui, Oahu)" },
  { value: "Europe/London", label: "UK (London)" },
  { value: "Europe/Paris", label: "Central Europe (Paris, Berlin)" },
  { value: "America/Sao_Paulo", label: "Brazil (São Paulo)" },
  { value: "America/Jamaica", label: "Jamaica" },
] as const;

export function todayKey(now = new Date(), timeZone = DEFAULT_TIME_ZONE) {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
}

function isUpcoming(show: Show, now?: Date) {
  return show.date >= todayKey(now, show.timeZone ?? DEFAULT_TIME_ZONE);
}

export function getPublishedShows(shows: Show[]) {
  return shows.filter((show) => show.published !== false);
}

export function getUpcomingShows(shows: Show[], now?: Date) {
  return getPublishedShows(shows)
    .filter((show) => isUpcoming(show, now))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPastShows(shows: Show[], now?: Date) {
  return getPublishedShows(shows)
    .filter((show) => !isUpcoming(show, now))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNextShow(shows: Show[], now?: Date) {
  return getUpcomingShows(shows, now)[0];
}

/** All shows (drafts included) split for the admin dashboard. */
export function splitForAdmin(shows: Show[], now?: Date) {
  const upcoming = shows
    .filter((show) => isUpcoming(show, now))
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = shows
    .filter((show) => !isUpcoming(show, now))
    .sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}

export function parseShowDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}
