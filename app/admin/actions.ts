"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { type Show, showTimeZones } from "@/content/shows";
import {
  adminConfigured,
  endSession,
  requireAdmin,
  startSession,
  verifyPassword,
} from "@/lib/admin-auth";
import { ShowsConflictError, updateShows } from "@/lib/shows-store";

export interface AdminFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
  /** Changes on every successful save so the form knows to reset. */
  savedAt?: number;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login(
  _prev: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  if (!adminConfigured()) {
    return {
      status: "error",
      message:
        "The admin password hasn't been set up yet. Run npm run admin:password first.",
    };
  }
  const password = String(formData.get("password") ?? "");
  if (!(password && (await verifyPassword(password)))) {
    await sleep(900); // slow down password guessing
    return {
      status: "error",
      message: "That password isn't right. Try again.",
    };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const timeZoneValues = showTimeZones.map((zone) => zone.value) as [
  string,
  ...string[],
];

const HAS_SCHEME = /^https?:\/\//i;

/** Accepts "tickets.com/x" as well as full URLs; blank means none. */
const optionalLink = z
  .string()
  .trim()
  .transform((value) =>
    value && !HAS_SCHEME.test(value) ? `https://${value}` : value
  )
  .refine((value) => {
    if (!value) {
      return true;
    }
    try {
      return Boolean(new URL(value).hostname.includes("."));
    } catch {
      return false;
    }
  }, "Enter a full web address, like https://tickets.com/show");

const showSchema = z.object({
  id: z.string().trim().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick the date of the show."),
  time: z
    .string()
    .trim()
    .regex(/^(\d{2}:\d{2})?$/, "Pick a start time, or leave it blank."),
  timeZone: z.enum(timeZoneValues, "Pick the show's time zone."),
  venue: z
    .string()
    .trim()
    .min(1, "Add the venue name.")
    .max(120, "Keep the venue under 120 characters."),
  city: z
    .string()
    .trim()
    .min(1, "Add the city, like Austin, TX.")
    .max(120, "Keep the city under 120 characters."),
  ticketUrl: optionalLink,
  rsvpUrl: optionalLink,
  note: z.string().trim().max(200, "Keep the note under 200 characters."),
  published: z.string().optional(),
});

/** "20:00" → "8:00 PM" */
function toDisplayTime(value: string) {
  if (!value) {
    return undefined;
  }
  const [hours, minutes] = value.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function slug(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

function refreshPublicPages() {
  revalidatePath("/");
  revalidatePath("/on-the-road");
  revalidatePath("/admin");
}

function textValues(formData: FormData) {
  const values: Record<string, string> = {};
  for (const [key, value] of formData) {
    if (typeof value === "string") {
      values[key] = value;
    }
  }
  return values;
}

export async function saveShow(
  _prev: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  await requireAdmin();
  const parsed = showSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
      values: textValues(formData),
    };
  }
  const data = parsed.data;
  const show: Show = {
    id:
      data.id ||
      `${data.date}-${slug(data.venue)}-${randomBytes(2).toString("hex")}`,
    published: data.published === "on",
    date: data.date,
    timeZone: data.timeZone,
    venue: data.venue,
    city: data.city,
    ...(data.time && { time: toDisplayTime(data.time) }),
    ...(data.ticketUrl && { ticketUrl: data.ticketUrl }),
    ...(data.rsvpUrl && { rsvpUrl: data.rsvpUrl }),
    ...(data.note && { note: data.note }),
  };

  try {
    await updateShows((shows) =>
      data.id
        ? shows.map((existing) => (existing.id === data.id ? show : existing))
        : [...shows, show]
    );
  } catch (error) {
    console.error("[admin] Saving a show failed.", error);
    return {
      status: "error",
      message:
        error instanceof ShowsConflictError
          ? "The calendar was changed somewhere else. Refresh the page and try again."
          : "Couldn't save right now. Please try again in a minute.",
      values: textValues(formData),
    };
  }
  refreshPublicPages();
  return {
    status: "success",
    message: data.id ? "Show updated." : "Show added to the calendar.",
    savedAt: Date.now(),
  };
}

export async function deleteShow(
  _prev: AdminFormState,
  formData: FormData
): Promise<AdminFormState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  try {
    await updateShows((shows) => shows.filter((show) => show.id !== id));
  } catch (error) {
    console.error("[admin] Deleting a show failed.", error);
    return {
      status: "error",
      message: "Couldn't delete that show. Please try again.",
    };
  }
  refreshPublicPages();
  return { status: "success", message: "Show deleted.", savedAt: Date.now() };
}
