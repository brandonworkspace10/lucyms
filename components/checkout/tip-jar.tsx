"use client";

import { HeartIcon } from "lucide-react";
import { useId, useState } from "react";
import { formatPrice } from "@/content/products";
import { cn } from "@/lib/utils";

const presets = [
  { cents: 500, label: "A coffee for the road" },
  { cents: 1500, label: "A fresh set of strings" },
  { cents: 3000, label: "Half a tank of gas" },
];
const TIP_RE = /^\d+(?:\.\d{0,2})?$/;
const MAX_TIP_CENTS = 100_000;

function initialChoice(cents: number) {
  if (cents === 0) {
    return "none";
  }
  return presets.some((preset) => preset.cents === cents)
    ? String(cents)
    : "custom";
}

interface TipJarProps {
  value: number;
  onChange: (cents: number) => void;
  disabled?: boolean;
}

export function TipJar({ value, onChange, disabled = false }: TipJarProps) {
  const id = useId();
  const [custom, setCustom] = useState("");
  const [choice, setChoice] = useState(() => initialChoice(value));
  const [customError, setCustomError] = useState<string | null>(null);
  const centsFrom = (dollars: string) => {
    if (!TIP_RE.test(dollars)) {
      return null;
    }
    const cents = Math.round(Number(dollars) * 100);
    return cents >= 100 && cents <= MAX_TIP_CENTS ? cents : null;
  };

  const optionClass = (selected: boolean) =>
    cn(
      "flex min-h-14 cursor-pointer flex-col justify-center rounded-2xl border-2 px-4 py-3 text-left transition-colors duration-150 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      "peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-2",
      selected
        ? "border-control-selected bg-control-selected text-control-selected-foreground"
        : "border-input bg-card hover:bg-accent"
    );

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="rounded-3xl bg-card p-5 ring-1 ring-border sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <HeartIcon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 className="font-semibold text-xl" id={`${id}-title`}>
            Support the Music
          </h2>
          <p className="mt-1 text-muted-foreground">
            Choose an amount that feels right. No pressure—listening and sharing
            already help.
          </p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">Choose a tip amount</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <label>
            <input
              checked={choice === "none"}
              className="peer sr-only"
              disabled={disabled}
              name={`${id}-tip`}
              onChange={() => {
                setCustom("");
                setCustomError(null);
                setChoice("none");
                onChange(0);
              }}
              type="radio"
            />
            <span className={optionClass(choice === "none")}>
              <span className="font-bold text-lg">No tip</span>
              <span className="text-sm">Not today</span>
            </span>
          </label>
          {presets.map((preset) => (
            <label key={preset.cents}>
              <input
                checked={choice === String(preset.cents)}
                className="peer sr-only"
                disabled={disabled}
                name={`${id}-tip`}
                onChange={() => {
                  setCustomError(null);
                  setChoice(String(preset.cents));
                  onChange(preset.cents);
                }}
                type="radio"
              />
              <span className={optionClass(choice === String(preset.cents))}>
                <span className="font-bold text-lg tabular-nums">
                  {formatPrice(preset.cents)}
                </span>
                <span className="text-sm">{preset.label}</span>
              </span>
            </label>
          ))}
          <label>
            <input
              checked={choice === "custom"}
              className="peer sr-only"
              disabled={disabled}
              name={`${id}-tip`}
              onChange={() => {
                setChoice("custom");
                const cents = centsFrom(custom);
                setCustomError(
                  custom && cents === null
                    ? "Enter an amount from $1 to $1,000 with no more than 2 decimal places."
                    : null
                );
                onChange(cents ?? 0);
              }}
              type="radio"
            />
            <span className={optionClass(choice === "custom")}>
              <span className="font-bold text-lg">Custom</span>
              <span className="text-sm">Any amount</span>
            </span>
          </label>
        </div>

        {choice === "custom" ? (
          <div className="mt-4 max-w-xs">
            <label
              className="mb-2 block font-semibold text-sm"
              htmlFor={`${id}-custom`}
            >
              Custom tip (USD)
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
              >
                $
              </span>
              <input
                aria-describedby={`${id}-custom-hint${customError ? ` ${id}-custom-error` : ""}`}
                aria-invalid={customError ? true : undefined}
                className="h-12 w-full rounded-xl border border-input bg-card pr-4 pl-8 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                disabled={disabled}
                id={`${id}-custom`}
                inputMode="decimal"
                max={1000}
                min={1}
                onChange={(event) => {
                  const next = event.target.value;
                  const cents = centsFrom(next);
                  setCustom(next);
                  setCustomError(
                    next && cents === null
                      ? "Enter an amount from $1 to $1,000 with no more than 2 decimal places."
                      : null
                  );
                  onChange(cents ?? 0);
                }}
                placeholder="20.00"
                step="0.01"
                type="number"
                value={custom}
              />
            </div>
            <p
              className="mt-2 text-muted-foreground text-sm"
              id={`${id}-custom-hint`}
            >
              Minimum $1.
            </p>
            <div aria-live="polite">
              {customError ? (
                <p
                  className="mt-2 font-medium text-destructive text-sm"
                  id={`${id}-custom-error`}
                >
                  {customError}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </fieldset>
    </section>
  );
}
