import {
  AlertTriangleIcon,
  ArrowUpRightIcon,
  CalendarPlusIcon,
  LogOutIcon,
  PencilIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { ShowForm } from "@/components/admin/show-form";
import { ShowRow } from "@/components/admin/show-row";
import { SectionGlow } from "@/components/section-glow";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { splitForAdmin } from "@/content/shows";
import { requireAdmin } from "@/lib/admin-auth";
import { loadShows, storageReady } from "@/lib/shows-store";
import { cn } from "@/lib/utils";
import { logout } from "./actions";

export const metadata: Metadata = { title: "Calendar admin" };

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  await requireAdmin();
  const [{ edit }, shows] = await Promise.all([searchParams, loadShows()]);
  const editing = edit ? shows.find((show) => show.id === edit) : undefined;
  const { upcoming, past } = splitForAdmin(shows);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep text-deep-foreground">
        <SectionGlow tone="deep" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold text-deep-accent text-sm uppercase tracking-[0.2em]">
              Admin
            </p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl">
              Your calendar
            </h1>
            <p className="mt-2 max-w-xl text-deep-muted-foreground text-lg">
              Add, edit or remove shows. Changes go live on the website as soon
              as you save.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className={buttonVariants({ size: "lg" })}
              href="/on-the-road"
              rel="noopener"
              target="_blank"
            >
              View calendar
              <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <form action={logout}>
              <Button
                className="border-deep-border bg-transparent text-deep-foreground hover:bg-deep-raised"
                size="lg"
                type="submit"
                variant="outline"
              >
                <LogOutIcon aria-hidden="true" />
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </section>

      <div className="bg-sun/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start lg:py-14">
          <section
            aria-labelledby="show-form-title"
            className={cn(
              "scroll-mt-24 rounded-4xl bg-card p-6 ring-1 ring-border sm:p-8 lg:sticky lg:top-24",
              editing && "ring-2 ring-primary"
            )}
            id="show-form"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                {editing ? (
                  <PencilIcon aria-hidden="true" className="size-5" />
                ) : (
                  <CalendarPlusIcon aria-hidden="true" className="size-5" />
                )}
              </span>
              <div>
                <h2 className="font-display text-2xl" id="show-form-title">
                  {editing ? "Edit show" : "Add a show"}
                </h2>
                {editing ? (
                  <p className="text-muted-foreground text-sm">
                    {editing.venue}, {editing.city}
                  </p>
                ) : null}
              </div>
            </div>
            {storageReady() ? null : (
              <p className="mb-5 flex items-start gap-2 rounded-2xl bg-destructive/10 p-4 font-medium text-destructive text-sm">
                <AlertTriangleIcon
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                />
                Saving isn’t set up yet: connect a Blob store to this project in
                Vercel.
              </p>
            )}
            <ShowForm key={editing?.id ?? "new"} show={editing} />
          </section>

          <div className="flex flex-col gap-10">
            <section aria-labelledby="upcoming-title">
              <h2
                className="flex items-baseline gap-3 font-display text-3xl"
                id="upcoming-title"
              >
                Upcoming
                <span className="font-sans font-semibold text-base text-muted-foreground">
                  {upcoming.length} {upcoming.length === 1 ? "show" : "shows"}
                </span>
              </h2>
              {upcoming.length > 0 ? (
                <ul className="mt-5 flex flex-col gap-3">
                  {upcoming.map((show) => (
                    <li key={show.id}>
                      <ShowRow show={show} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 rounded-3xl border-2 border-border border-dashed bg-card/60 p-8 text-center text-muted-foreground">
                  No upcoming shows yet. Add your first one with the form.
                </p>
              )}
            </section>

            {past.length > 0 ? (
              <section aria-labelledby="past-title">
                <details className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-2xl font-display text-3xl focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-3" id="past-title">
                      Past shows
                      <span className="font-sans font-semibold text-base text-muted-foreground">
                        {past.length}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-2xl transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ul className="mt-5 flex flex-col gap-3">
                    {past.map((show) => (
                      <li key={show.id}>
                        <ShowRow past show={show} />
                      </li>
                    ))}
                  </ul>
                </details>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
