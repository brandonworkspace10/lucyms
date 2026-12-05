"use client";

import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { EventCard } from "@/components/event-card";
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
  const [selected, setSelected] = useState<string | null>(null);
  const [list, setList] = useState(false);
  const start = parseShowDate(`${month}-01`);
  const year = start.getUTCFullYear();
  const m = start.getUTCMonth();
  const monthly = shows.filter((show) => show.date.startsWith(month));
  const visible = selected
    ? monthly.filter((show) => show.date === selected)
    : monthly;
  const cells = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(Date.UTC(year, m, 1 + index - start.getUTCDay()));
    return { date, key: date.toISOString().slice(0, 10) };
  });
  function navigate(offset: number) {
    setMonth(new Date(Date.UTC(year, m + offset, 1)).toISOString().slice(0, 7));
    setSelected(null);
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
        <div className="overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border">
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
          <table
            aria-label={monthFormat.format(start)}
            className="w-full table-fixed border-collapse text-center"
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
              {Array.from({ length: 6 }, (_, week) => (
                <tr key={cells[week * 7].key}>
                  {cells.slice(week * 7, week * 7 + 7).map(({ date, key }) => {
                    const events = monthly.filter((show) => show.date === key);
                    const current = key.startsWith(month);
                    return (
                      <td
                        className={cn(
                          "border border-border p-0 align-middle",
                          !current && "bg-muted/50"
                        )}
                        key={key}
                      >
                        {events.length ? (
                          <button
                            aria-label={`${dateFormat.format(date)}: ${events.map((s) => s.venue).join(", ")}`}
                            aria-pressed={selected === key}
                            className={cn(
                              "flex min-h-14 w-full flex-col items-center justify-center gap-0.5 bg-highlight/30 font-bold hover:bg-highlight/60 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:h-20",
                              selected === key && "ring-2 ring-brand ring-inset"
                            )}
                            onClick={() =>
                              setSelected(selected === key ? null : key)
                            }
                            type="button"
                          >
                            {date.getUTCDate()}
                            <span
                              aria-hidden="true"
                              className="size-2 rounded-full bg-link"
                            />
                            <span
                              aria-hidden="true"
                              className="hidden max-w-full truncate px-1 text-brand text-xs sm:block"
                            >
                              {events[0].city.split(",")[0]}
                              {events.length > 1 && ` +${events.length - 1}`}
                            </span>
                          </button>
                        ) : (
                          <span className="flex h-14 items-center justify-center text-muted-foreground tabular-nums sm:h-20">
                            {current ? date.getUTCDate() : null}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-muted/50 p-4 sm:p-6">
            <p
              aria-live="polite"
              className="mb-3 flex items-center gap-2 font-semibold text-brand text-sm"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-link"
              />
              {selected
                ? dateFormat.format(parseShowDate(selected))
                : `${monthly.length} ${monthly.length === 1 ? "show" : "shows"} this month`}
            </p>
            {visible.length ? (
              <ul className="grid gap-3">
                {visible.map((show) => (
                  <li key={show.id}>
                    <EventCard
                      show={show}
                      variant={show.date < today ? "past" : "upcoming"}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">
                No shows scheduled for this month.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
