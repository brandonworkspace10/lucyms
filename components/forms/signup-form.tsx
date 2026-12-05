"use client";

import { CheckCircle2Icon, Loader2Icon } from "lucide-react";
import { useActionState, useEffect, useId, useRef } from "react";
import { type FormState, subscribe } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SignupFormProps {
  list: "newsletter" | "film";
  label?: string;
  buttonLabel?: string;
  helperText?: string;
  tone?: "light" | "deep";
  className?: string;
}

const initialState: FormState = { status: "idle" };

export function SignupForm({
  list,
  label = "Email address",
  buttonLabel = "Sign me up",
  helperText,
  tone = "light",
  className,
}: SignupFormProps) {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLOutputElement>(null);
  const deep = tone === "deep";
  const emailError = state.fieldErrors?.email;
  const describedBy = [helperText && `${id}-help`, emailError && `${id}-error`]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error" && emailError) {
      formRef.current
        ?.querySelector<HTMLInputElement>("input[type=email]")
        ?.focus();
    }
  }, [emailError, state.status]);

  if (state.status === "success") {
    return (
      <output
        className={cn(
          "flex items-start gap-3 rounded-2xl p-4 font-medium",
          deep
            ? "bg-deep-raised text-deep-foreground"
            : "bg-secondary text-secondary-foreground",
          className
        )}
        ref={successRef}
        tabIndex={-1}
      >
        <CheckCircle2Icon
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0"
        />
        {state.message}
      </output>
    );
  }

  return (
    <form
      action={formAction}
      className={cn("w-full", className)}
      noValidate
      ref={formRef}
    >
      <input name="list" type="hidden" value={list} />
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          autoComplete="off"
          id={`${id}-company`}
          name="company"
          tabIndex={-1}
        />
      </div>

      <label
        className={cn(
          "mb-2 block font-semibold text-sm",
          deep ? "text-deep-foreground" : "text-foreground"
        )}
        htmlFor={`${id}-email`}
      >
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          aria-describedby={describedBy || undefined}
          aria-invalid={emailError ? true : undefined}
          autoComplete="email"
          className={cn(
            "h-12 rounded-full px-5 text-base md:text-base",
            deep
              ? "border-deep-muted-foreground bg-deep-raised text-deep-foreground placeholder:text-deep-muted-foreground focus-visible:border-deep-accent focus-visible:ring-deep-accent/40"
              : "bg-card"
          )}
          defaultValue={state.values?.email}
          id={`${id}-email`}
          inputMode="email"
          name="email"
          placeholder="you@example.com"
          required
          spellCheck={false}
          type="email"
        />
        <Button
          className="sm:w-auto"
          disabled={pending}
          size="xl"
          type="submit"
        >
          {pending ? (
            <Loader2Icon aria-hidden="true" className="animate-spin" />
          ) : null}
          {pending ? "Signing up…" : buttonLabel}
        </Button>
      </div>
      {helperText ? (
        <p
          className={cn(
            "mt-2 text-sm",
            deep ? "text-deep-muted-foreground" : "text-muted-foreground"
          )}
          id={`${id}-help`}
        >
          {helperText}
        </p>
      ) : null}
      <div aria-live="polite">
        {emailError || state.message ? (
          <p
            className={cn(
              "mt-2 font-medium text-sm",
              deep ? "text-danger-on-deep" : "text-destructive"
            )}
            id={`${id}-error`}
          >
            {emailError ?? state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
