"use client";

import { EyeIcon, EyeOffIcon, Loader2Icon, LogInIcon } from "lucide-react";
import { useActionState, useId, useState } from "react";
import { type AdminFormState, login } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: AdminFormState = { status: "idle" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const [visible, setVisible] = useState(false);
  const id = useId();
  const error = state.status === "error" ? state.message : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label className="font-semibold text-sm" htmlFor={`${id}-password`}>
          Password
        </label>
        <div className="relative">
          <Input
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={error ? true : undefined}
            autoComplete="current-password"
            autoFocus
            className="h-12 rounded-xl bg-card pr-12 pl-4 text-base md:text-base"
            id={`${id}-password`}
            name="password"
            required
            type={visible ? "text" : "password"}
          />
          <button
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() => setVisible((v) => !v)}
            type="button"
          >
            {visible ? (
              <EyeOffIcon aria-hidden="true" className="size-5" />
            ) : (
              <EyeIcon aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
        <div aria-live="polite">
          {error ? (
            <p
              className="font-medium text-destructive text-sm"
              id={`${id}-error`}
            >
              {error}
            </p>
          ) : null}
        </div>
      </div>
      <Button className="w-full" disabled={pending} size="xl" type="submit">
        {pending ? (
          <Loader2Icon aria-hidden="true" className="animate-spin" />
        ) : (
          <LogInIcon aria-hidden="true" />
        )}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
