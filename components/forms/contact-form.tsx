"use client";

import {
  CheckCircle2Icon,
  ChevronDownIcon,
  Loader2Icon,
  SendIcon,
} from "lucide-react";
import {
  type ReactNode,
  useActionState,
  useEffect,
  useId,
  useRef,
} from "react";
import { type FormState, sendBookingInquiry } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const inquiryTypes = [
  "Live show / booking",
  "Production work",
  "Press",
  "Other",
] as const;

const initialState: FormState = { status: "idle" };

const controlClass = "h-12 rounded-xl bg-card px-4 text-base md:text-base";

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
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

export function ContactForm({ className }: { className?: string }) {
  const [state, formAction, pending] = useActionState(
    sendBookingInquiry,
    initialState
  );
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLOutputElement>(null);
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};
  const describedBy = (name: string, hint: boolean) => {
    if (errors[name]) {
      return `${id}-${name}-error`;
    }
    return hint ? `${id}-${name}-hint` : undefined;
  };
  const fieldProps = (name: string, hint = false) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(name, hint),
  });

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      return;
    }
    if (state.status === "error" && state.fieldErrors) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [state.fieldErrors, state.status]);

  if (state.status === "success") {
    return (
      <output
        className={cn(
          "flex items-start gap-3 rounded-3xl bg-secondary p-6 text-secondary-foreground",
          className
        )}
        ref={successRef}
        tabIndex={-1}
      >
        <CheckCircle2Icon
          aria-hidden="true"
          className="mt-0.5 size-6 shrink-0"
        />
        <span className="font-medium text-lg">{state.message}</span>
      </output>
    );
  }

  return (
    <form
      action={formAction}
      className={cn("grid gap-5 sm:grid-cols-2", className)}
      noValidate
      ref={formRef}
    >
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          autoComplete="off"
          id={`${id}-company`}
          name="company"
          tabIndex={-1}
        />
      </div>

      <Field error={errors.name} id={`${id}-name`} label="Your name">
        <Input
          {...fieldProps("name")}
          autoComplete="name"
          className={controlClass}
          required
        />
      </Field>
      <Field error={errors.email} id={`${id}-email`} label="Email">
        <Input
          {...fieldProps("email")}
          autoComplete="email"
          className={controlClass}
          inputMode="email"
          required
          spellCheck={false}
          type="email"
        />
      </Field>

      <Field error={errors.type} id={`${id}-type`} label="What's this about?">
        <div className="relative">
          <select
            {...fieldProps("type")}
            className={cn(
              controlClass,
              "w-full cursor-pointer appearance-none border border-input pr-10 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive"
            )}
            defaultValue={values.type ?? ""}
            required
          >
            <option disabled value="">
              Choose one…
            </option>
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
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
        hint="A date, a range, or “flexible” all work."
        id={`${id}-date`}
        label="Date(s)"
        optional
      >
        <Input
          {...fieldProps("date", true)}
          autoComplete="off"
          className={controlClass}
        />
      </Field>

      <div className="sm:col-span-2">
        <Field id={`${id}-location`} label="Venue or location" optional>
          <Input
            {...fieldProps("location")}
            autoComplete="off"
            className={controlClass}
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field
          error={errors.message}
          hint="Tell us about the event or project — audience size, set length, budget, anything helpful."
          id={`${id}-message`}
          label="Message"
        >
          <Textarea
            {...fieldProps("message", true)}
            className="min-h-36 rounded-xl bg-card px-4 py-3 text-base md:text-base"
            required
          />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button disabled={pending} size="xl" type="submit">
          {pending ? (
            <Loader2Icon aria-hidden="true" className="animate-spin" />
          ) : (
            <SendIcon aria-hidden="true" />
          )}
          {pending ? "Sending…" : "Send inquiry"}
        </Button>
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
