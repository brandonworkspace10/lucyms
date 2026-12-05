import data from "./shows.json";

export interface Show {
  id: string;
  /** YYYY-MM-DD, interpreted as the show's local calendar date. */
  date: string;
  time?: string;
  venue: string;
  city: string;
  ticketUrl?: string;
  rsvpUrl?: string;
  note?: string;
}

const shows: Show[] = data.shows;

export function todayKey(now = new Date()) {
  // Compare calendar dates in Pacific time so a show stays "upcoming" through its own night.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
  }).format(now);
}

export function getUpcomingShows(now?: Date) {
  const today = todayKey(now);
  return shows
    .filter((show) => show.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPastShows(now?: Date) {
  const today = todayKey(now);
  return shows
    .filter((show) => show.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNextShow(now?: Date) {
  return getUpcomingShows(now)[0];
}

export function parseShowDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}
