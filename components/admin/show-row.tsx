"use client";

import {
  ArrowUpRightIcon,
  ClockIcon,
  EyeOffIcon,
  Loader2Icon,
  MapPinIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { type AdminFormState, deleteShow } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { parseShowDate, type Show } from "@/content/shows";
import { cn } from "@/lib/utils";

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options });
const monthFmt = fmt({ month: "short" });
const dayFmt = fmt({ day: "numeric" });
const weekdayYearFmt = fmt({ weekday: "short", year: "numeric" });

const initialState: AdminFormState = { status: "idle" };

export function ShowRow({
  show,
  past = false,
}: {
  show: Show;
  past?: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(deleteShow, initialState);
  const handled = useRef<number | undefined>(undefined);
  const date = parseShowDate(show.date);
  const draft = show.published === false;

  useEffect(() => {
    if (state.savedAt !== handled.current && state.status !== "idle") {
      handled.current = state.savedAt;
      if (state.status === "success") {
        toast.success(state.message);
      } else {
        toast.error(state.message);
        setConfirming(false);
      }
    }
  }, [state]);

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-3xl bg-card p-4 ring-1 ring-border sm:flex-row sm:items-center sm:gap-5 sm:p-5",
        (draft || past) && "bg-card/70"
      )}
    >
      <time
        className={cn(
          "flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl py-2.5",
          past
            ? "bg-muted text-muted-foreground"
            : "bg-deep text-deep-foreground"
        )}
        dateTime={show.date}
      >
        <span
          className={cn(
            "font-semibold text-xs uppercase tracking-widest",
            !past && "text-deep-accent"
          )}
        >
          {monthFmt.format(date)}
        </span>
        <span className="font-display text-3xl leading-none">
          {dayFmt.format(date)}
        </span>
        <span className="mt-1 text-xs opacity-80">
          {weekdayYearFmt.format(date)}
        </span>
      </time>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-lg leading-snug">{show.venue}</h3>
          {draft ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 font-semibold text-muted-foreground text-xs">
              <EyeOffIcon aria-hidden="true" className="size-3.5" />
              Draft, hidden from the site
            </span>
          ) : null}
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground text-sm">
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
          {show.ticketUrl || show.rsvpUrl ? (
            <a
              className="inline-flex items-center gap-1 font-semibold text-link underline underline-offset-4"
              href={show.ticketUrl ?? show.rsvpUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {show.ticketUrl ? "Tickets" : "RSVP"} link
              <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
            </a>
          ) : null}
        </p>
        {show.note ? <p className="mt-1.5 text-sm">{show.note}</p> : null}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {confirming ? (
          <form
            action={formAction}
            className="flex flex-wrap items-center gap-2"
          >
            <input name="id" type="hidden" value={show.id} />
            <span className="font-semibold text-sm">Delete this show?</span>
            <Button
              disabled={pending}
              size="lg"
              type="submit"
              variant="destructive"
            >
              {pending ? (
                <Loader2Icon aria-hidden="true" className="animate-spin" />
              ) : (
                <Trash2Icon aria-hidden="true" />
              )}
              Yes, delete
            </Button>
            <Button
              disabled={pending}
              onClick={() => setConfirming(false)}
              size="lg"
              type="button"
              variant="outline"
            >
              Keep it
            </Button>
          </form>
        ) : (
          <>
            <Link
              className={buttonVariants({ size: "lg", variant: "outline" })}
              href={`/admin?edit=${encodeURIComponent(show.id)}#show-form`}
              scroll={false}
            >
              <PencilIcon aria-hidden="true" />
              Edit
              <span className="sr-only"> {show.venue}</span>
            </Link>
            <Button
              onClick={() => setConfirming(true)}
              size="lg"
              type="button"
              variant="ghost"
            >
              <Trash2Icon aria-hidden="true" />
              Delete
              <span className="sr-only"> {show.venue}</span>
            </Button>
          </>
        )}
      </div>
    </article>
  );
}
