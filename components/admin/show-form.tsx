"use client";

import {
  ChevronDownIcon,
  Loader2Icon,
  PlusIcon,
  SaveIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type ReactNode,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { type AdminFormState, saveShow } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Input } from "@/components/ui/input";
import { DEFAULT_TIME_ZONE, type Show, showTimeZones } from "@/content/shows";
import { cn } from "@/lib/utils";

const initialState: AdminFormState = { status: "idle" };
const controlClass = "h-12 rounded-xl bg-card px-4 text-base md:text-base";

function Field({
  id,
  label,
  optional,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label className="font-semibold text-sm" htmlFor={id}>
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-muted-foreground">
            (optional)
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p className="text-muted-foreground text-sm" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="font-medium text-destructive text-sm" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

const DISPLAY_TIME = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i;

/** "8:00 PM" → "20:00" for the time picker. */
function toInputTime(display?: string) {
  const match = display?.match(DISPLAY_TIME);
  if (!match) {
    return "";
  }
  const [, h, m, suffix] = match;
  const hours = (Number(h) % 12) + (suffix.toUpperCase() === "PM" ? 12 : 0);
  return `${String(hours).padStart(2, "0")}:${m}`;
}

function defaultsFor(show?: Show): Record<string, string> {
  return {
    id: show?.id ?? "",
    date: show?.date ?? "",
    time: toInputTime(show?.time),
    timeZone: show?.timeZone ?? DEFAULT_TIME_ZONE,
    venue: show?.venue ?? "",
    city: show?.city ?? "",
    ticketUrl: show?.ticketUrl ?? "",
    rsvpUrl: show?.rsvpUrl ?? "",
    note: show?.note ?? "",
    published: show?.published === false ? "" : "on",
  };
}

function SubmitLabel({
  pending,
  editing,
}: {
  pending: boolean;
  editing: boolean;
}) {
  if (pending) {
    return (
      <>
        <Loader2Icon aria-hidden="true" className="animate-spin" />
        Saving…
      </>
    );
  }
  return editing ? (
    <>
      <SaveIcon aria-hidden="true" />
      Save changes
    </>
  ) : (
    <>
      <PlusIcon aria-hidden="true" />
      Add show
    </>
  );
}

export function ShowForm({ show }: { show?: Show }) {
  const editing = Boolean(show);
  const [state, formAction, pending] = useActionState(saveShow, initialState);
  const [formKey, setFormKey] = useState(0);
  const router = useRouter();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const handledSave = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (state.status === "success" && state.savedAt !== handledSave.current) {
      handledSave.current = state.savedAt;
      toast.success(state.message);
      if (editing) {
        router.replace("/admin");
      } else {
        setFormKey((key) => key + 1);
      }
    }
    if (state.status === "error" && state.fieldErrors) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [editing, router, state]);

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values =
    state.status === "error" && state.values ? state.values : defaultsFor(show);
  const describedBy = (name: string, hint: boolean) => {
    if (errors[name]) {
      return `${id}-${name}-error`;
    }
    return hint ? `${id}-${name}-hint` : undefined;
  };
  const fieldProps = (name: string, hint = false) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(name, hint),
  });

  return (
    <form
      action={formAction}
      className="grid gap-5 sm:grid-cols-2"
      key={`${show?.id ?? "new"}-${formKey}`}
      noValidate
      ref={formRef}
    >
      <input name="id" type="hidden" value={show?.id ?? ""} />

      <Field error={errors.date} id={`${id}-date`} label="Date">
        <Input
          {...fieldProps("date")}
          className={controlClass}
          required
          type="date"
        />
      </Field>
      <Field
        error={errors.time}
        hint="Leave blank if it's not set yet."
        id={`${id}-time`}
        label="Start time"
        optional
      >
        <Input
          {...fieldProps("time", true)}
          className={controlClass}
          step={900}
          type="time"
        />
      </Field>

      <Field error={errors.venue} id={`${id}-venue`} label="Venue">
        <Input
          {...fieldProps("venue")}
          autoComplete="off"
          className={controlClass}
          placeholder="The Blue Room"
          required
        />
      </Field>
      <Field error={errors.city} id={`${id}-city`} label="City">
        <Input
          {...fieldProps("city")}
          autoComplete="off"
          className={controlClass}
          placeholder="Austin, TX"
          required
        />
      </Field>

      <Field
        className="sm:col-span-2"
        error={errors.timeZone}
        hint="Where the show is. Used to move it to Past shows on the right day."
        id={`${id}-timeZone`}
        label="Time zone"
      >
        <div className="relative">
          <select
            {...fieldProps("timeZone", true)}
            className={cn(
              controlClass,
              "w-full cursor-pointer appearance-none border border-input pr-10 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive"
            )}
          >
            {showTimeZones.map((zone) => (
              <option key={zone.value} value={zone.value}>
                {zone.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
          />
        </div>
      </Field>

      <Field
        error={errors.ticketUrl}
        hint="Adds a “Get tickets” button."
        id={`${id}-ticketUrl`}
        label="Ticket link"
        optional
      >
        <Input
          {...fieldProps("ticketUrl", true)}
          autoComplete="off"
          className={controlClass}
          inputMode="url"
          placeholder="https://"
          spellCheck={false}
        />
      </Field>
      <Field
        error={errors.rsvpUrl}
        hint="For free shows. Adds an “RSVP” button."
        id={`${id}-rsvpUrl`}
        label="RSVP link"
        optional
      >
        <Input
          {...fieldProps("rsvpUrl", true)}
          autoComplete="off"
          className={controlClass}
          inputMode="url"
          placeholder="https://"
          spellCheck={false}
        />
      </Field>

      <Field
        className="sm:col-span-2"
        error={errors.note}
        hint="A short line under the venue, like “Full band” or “Free, all ages”."
        id={`${id}-note`}
        label="Note"
        optional
      >
        <Input
          {...fieldProps("note", true)}
          autoComplete="off"
          className={controlClass}
          maxLength={200}
        />
      </Field>

      <label
        className="flex cursor-pointer items-start gap-3 rounded-2xl bg-muted p-4 sm:col-span-2"
        htmlFor={`${id}-published`}
      >
        <input
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary"
          defaultChecked={values.published === "on"}
          id={`${id}-published`}
          name="published"
          type="checkbox"
        />
        <span>
          <span className="block font-semibold">Show it on the website</span>
          <span className="block text-muted-foreground text-sm">
            Untick to save it as a draft that only you can see here.
          </span>
        </span>
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button disabled={pending} size="xl" type="submit">
          <SubmitLabel editing={editing} pending={pending} />
        </Button>
        {editing ? (
          <Link
            className={buttonVariants({ size: "xl", variant: "outline" })}
            href="/admin"
          >
            <XIcon aria-hidden="true" />
            Cancel
          </Link>
        ) : null}
        <div aria-live="polite">
          {state.status === "error" && state.message ? (
            <p className="font-medium text-destructive text-sm">
              {state.message}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
