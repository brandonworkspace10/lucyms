"use client";

import {
  ArrowUpRightIcon,
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type ReactNode, useState } from "react";
import { buttonVariants } from "@/components/ui/button-variants";
import { parseShowDate, type Show } from "@/content/shows";
import { cn } from "@/lib/utils";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeZone: "UTC",
});
const control =
  "inline-flex size-11 items-center justify-center rounded-full border border-deep-muted-foreground/50 hover:bg-deep-raised focus-visible:outline-2 focus-visible:outline-deep-accent";

function monthKey(date: Date) {
  return date.toISOString().slice(0, 7);
}

function firstDateForMonth(month: string, shows: Show[], today: string) {
  const firstShow = shows.find((show) => show.date.startsWith(month));
  if (firstShow) {
    return firstShow.date;
  }
  return today.startsWith(month) ? today : `${month}-01`;
}

function actionFor(show: Show) {
  if (show.ticketUrl) {
    return { href: show.ticketUrl, label: "Get tickets" };
  }
  if (show.rsvpUrl) {
    return { href: show.rsvpUrl, label: "RSVP" };
  }
  return null;
}

interface CalendarDayProps {
  date: Date;
  dateKey: string;
  events: Show[];
  current: boolean;
  isToday: boolean;
  isSelected: boolean;
  onSelect: (date: string) => void;
}

function CalendarDay({
  date,
  dateKey,
  events,
  current,
  isToday,
  isSelected,
  onSelect,
}: CalendarDayProps) {
  if (!current) {
    return (
      <td className="border border-border bg-muted/50 p-0 align-middle">
        <span className="flex h-16 items-center justify-center text-muted-foreground/60 tabular-nums sm:h-20">
          {date.getUTCDate()}
        </span>
      </td>
    );
  }
  const eventLabel = events.length
    ? `; ${events.map((show) => show.venue).join(", ")}`
    : "; no show scheduled";
  return (
    <td className="border border-border p-0 align-middle">
      <button
        aria-current={isToday ? "date" : undefined}
        aria-label={`${dateFormat.format(date)}${eventLabel}`}
        aria-pressed={isSelected}
        className={cn(
          "relative flex h-16 w-full flex-col items-center justify-center gap-0.5 font-semibold tabular-nums hover:bg-accent focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:h-20",
          events.length && "bg-status-info text-status-info-foreground",
          isSelected &&
            "bg-control-selected text-control-selected-foreground ring-2 ring-brand ring-inset"
        )}
        onClick={() => onSelect(dateKey)}
        type="button"
      >
        {date.getUTCDate()}
        {events.length ? (
          <>
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-event-indicator"
            />
            <span
              aria-hidden="true"
              className="hidden max-w-full truncate px-1 text-xs sm:block"
            >
              {events[0].city.split(",")[0]}
              {events.length > 1 && ` +${events.length - 1}`}
            </span>
          </>
        ) : null}
        {isToday ? (
          <span
            aria-hidden="true"
            className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-brand"
          />
        ) : null}
      </button>
    </td>
  );
}

export function TourCalendar({
  shows,
  today,
  children,
}: {
  shows: Show[];
  today: string;
  children: ReactNode;
}) {
  const first = shows.find((show) => show.date >= today)?.date ?? today;
  const [month, setMonth] = useState(first.slice(0, 7));
  const [selected, setSelected] = useState(first);
  const [list, setList] = useState(false);
  const reduceMotion = useReducedMotion();
  const start = parseShowDate(`${month}-01`);
  const year = start.getUTCFullYear();
  const m = start.getUTCMonth();
  const monthly = shows.filter((show) => show.date.startsWith(month));
  const selectedShows = shows.filter((show) => show.date === selected);
  const daysInMonth = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
  const cellCount =
    Math.ceil((start.getUTCDay() + daysInMonth) / weekdays.length) *
    weekdays.length;
  const cells = Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(Date.UTC(year, m, 1 + index - start.getUTCDay()));
    return { date, key: date.toISOString().slice(0, 10) };
  });
  function navigate(offset: number) {
    const nextMonth = monthKey(new Date(Date.UTC(year, m + offset, 1)));
    setMonth(nextMonth);
    setSelected(firstDateForMonth(nextMonth, shows, today));
  }
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold text-brand">
          <CalendarDaysIcon aria-hidden="true" size={20} />
          Tour calendar
        </h2>
        <fieldset
          aria-label="Tour date view"
          className="inline-flex rounded-full bg-muted p-1"
        >
          {["Calendar", "List"].map((label) => {
            const active = list === (label === "List");
            return (
              <button
                aria-pressed={active}
                className={cn(
                  "min-h-11 rounded-full px-5 font-semibold text-sm focus-visible:outline-ring",
                  active && "bg-deep text-deep-foreground"
                )}
                key={label}
                onClick={() => setList(label === "List")}
                type="button"
              >
                {label}
              </button>
            );
          })}
        </fieldset>
      </div>
      {list ? (
        children
      ) : (
        <div className="overflow-hidden rounded-4xl bg-card shadow-card ring-1 ring-border">
          <div className="flex items-center justify-between gap-2 bg-deep px-4 py-5 text-deep-foreground sm:px-7">
            <div>
              <p className="font-semibold text-deep-accent text-xs uppercase tracking-widest">
                On the road
              </p>
              <h3
                aria-live="polite"
                className="mt-1 font-display text-2xl sm:text-4xl"
              >
                {monthFormat.format(start)}
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous month"
                className={control}
                onClick={() => navigate(-1)}
                type="button"
              >
                <ChevronLeftIcon />
              </button>
              <button
                aria-label="Next month"
                className={control}
                onClick={() => navigate(1)}
                type="button"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
          <div aria-hidden="true" className="tie-dye-line h-1" />
          <div className="overflow-x-auto overscroll-x-contain">
            <table
              aria-label={monthFormat.format(start)}
              className="w-full min-w-[22rem] table-fixed border-collapse text-center"
            >
              <thead className="bg-muted text-brand">
                <tr>
                  {weekdays.map((day) => (
                    <th
                      className="py-2.5 text-xs uppercase tracking-wide"
                      key={day}
                      scope="col"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from(
                  { length: cellCount / weekdays.length },
                  (_, week) => (
                    <tr key={cells[week * 7].key}>
                      {cells
                        .slice(week * 7, week * 7 + 7)
                        .map(({ date, key }) => {
                          const events = shows.filter(
                            (show) => show.date === key
                          );
                          return (
                            <CalendarDay
                              current={key.startsWith(month)}
                              date={date}
                              dateKey={key}
                              events={events}
                              isSelected={selected === key}
                              isToday={key === today}
                              key={key}
                              onSelect={setSelected}
                            />
                          );
                        })}
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
          <div className="min-h-44 overflow-hidden bg-muted/50 p-4 sm:p-6">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                aria-live="polite"
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -6,
                }}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 6,
                }}
                key={selected}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <p className="font-semibold text-brand text-sm">
                  {dateFormat.format(parseShowDate(selected))}
                </p>
                {selectedShows.length ? (
                  <ul className="mt-3 divide-y divide-border rounded-2xl bg-card ring-1 ring-border">
                    {selectedShows.map((show) => {
                      const action = actionFor(show);
                      return (
                        <li
                          className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                          key={show.id}
                        >
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-lg">
                              {show.venue}
                            </h4>
                            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground text-sm">
                              <span className="inline-flex items-center gap-1.5">
                                <MapPinIcon
                                  aria-hidden="true"
                                  className="size-4"
                                />
                                {show.city}
                              </span>
                              {show.time ? (
                                <span className="inline-flex items-center gap-1.5">
                                  <ClockIcon
                                    aria-hidden="true"
                                    className="size-4"
                                  />
                                  {show.time} local time
                                </span>
                              ) : null}
                            </p>
                            {show.note ? (
                              <p className="mt-2 text-sm">{show.note}</p>
                            ) : null}
                          </div>
                          {action ? (
                            <a
                              className={buttonVariants({
                                size: "lg",
                                variant: "outline",
                              })}
                              href={action.href}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              {action.label}
                              <span className="sr-only">
                                {` for ${show.venue} (opens in a new tab)`}
                              </span>
                              <ArrowUpRightIcon
                                aria-hidden="true"
                                data-icon="inline-end"
                              />
                            </a>
                          ) : (
                            <p className="font-medium text-muted-foreground text-sm">
                              Ticket details coming soon
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="mt-3 rounded-2xl border border-border border-dashed bg-card p-5">
                    <p className="font-medium">No show scheduled this day.</p>
                    <p className="mt-1 text-muted-foreground text-sm">
                      Choose a date with a coral dot to view show details.
                    </p>
                  </div>
                )}
                {!selectedShows.length && monthly.length === 0 ? (
                  <p className="mt-3 text-muted-foreground text-sm">
                    New dates for {monthFormat.format(start)} have not been
                    announced yet.
                  </p>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </>
  );
}
