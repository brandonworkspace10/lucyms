"use client";

import { HeartIcon } from "lucide-react";
import { useId, useState } from "react";
import { formatPrice } from "@/content/products";
import { cn } from "@/lib/utils";

// TODO: Adjust preset amounts and what each one pays for.
const presets = [
  { cents: 500, label: "A coffee for the road" },
  { cents: 1500, label: "A fresh set of strings" },
  { cents: 3000, label: "Half a tank of gas" },
];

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
}

export function TipJar({ value, onChange }: TipJarProps) {
  const id = useId();
  const [custom, setCustom] = useState("");
  const [choice, setChoice] = useState(() => initialChoice(value));
  const centsFrom = (dollars: string) => {
    const cents = Math.round(Number(dollars) * 100);
    return Number.isFinite(cents) && cents >= 100 ? cents : 0;
  };

  const optionClass = (selected: boolean) =>
    cn(
      "flex min-h-14 cursor-pointer flex-col justify-center rounded-2xl border-2 px-4 py-3 text-left transition-colors duration-150",
      "peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-2",
      selected
        ? "border-foreground bg-highlight text-highlight-foreground"
        : "border-input bg-card hover:bg-accent"
    );

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="rounded-3xl bg-card p-5 ring-1 ring-border sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="tie-dye flex size-11 shrink-0 animate-tie-dye items-center justify-center rounded-full">
          <HeartIcon
            aria-hidden="true"
            className="size-5 fill-card text-card"
          />
        </span>
        <div>
          <h2 className="font-display text-2xl" id={`${id}-title`}>
            Support the Music
          </h2>
          <p className="mt-1 text-muted-foreground">
            Independent music runs on people like you. Every tip goes straight
            to keeping the van on the road. Totally optional.
          </p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">Choose a tip amount</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((preset) => (
            <label key={preset.cents}>
              <input
                checked={choice === String(preset.cents)}
                className="peer sr-only"
                name={`${id}-tip`}
                onChange={() => {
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
              name={`${id}-tip`}
              onChange={() => {
                setChoice("custom");
                onChange(centsFrom(custom));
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
                aria-describedby={`${id}-custom-hint`}
                className="h-12 w-full rounded-xl border border-input bg-card pr-4 pl-8 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                id={`${id}-custom`}
                inputMode="decimal"
                min={1}
                onChange={(event) => {
                  setCustom(event.target.value);
                  onChange(centsFrom(event.target.value));
                }}
                placeholder="20"
                step="1"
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
          </div>
        ) : null}

        {choice === "none" ? null : (
          <button
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center font-medium text-link text-sm underline underline-offset-4"
            onClick={() => {
              setCustom("");
              setChoice("none");
              onChange(0);
            }}
            type="button"
          >
            Remove tip
          </button>
        )}
      </fieldset>
    </section>
  );
}
