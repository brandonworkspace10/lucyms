"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const BAR_PEAKS = [
  0.42, 0.6, 0.78, 0.5, 0.9, 0.58, 0.45, 0.82, 0.52, 0.7, 0.88, 0.48, 0.64,
  0.76, 0.5, 0.84, 0.56, 0.72, 0.4, 0.86, 0.54, 0.68, 0.8, 0.46, 0.74, 0.58,
  0.82, 0.62, 0.48, 0.76, 0.52, 0.66, 0.8, 0.5, 0.72, 0.58, 0.44, 0.7, 0.56,
  0.78,
];

const BLUE = "#1f8fb0";

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );
}

/** Shared skinny blue volume meter used under titles and the YouTube frame. */
export function VolumeBars({
  className,
  barCount = 32,
  heightClassName = "h-3.5 sm:h-4",
}: {
  className?: string;
  barCount?: number;
  heightClassName?: string;
}) {
  const reduceMotion = useReducedMotion();
  const count = Math.max(8, Math.min(barCount, 64));

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex w-full items-center justify-between",
        heightClassName,
        className
      )}
    >
      {Array.from({ length: count }, (_, index) => {
        const peak = BAR_PEAKS[index % BAR_PEAKS.length] ?? 0.5;
        return (
          <span
            className={cn(
              "w-px shrink-0 rounded-full sm:w-0.5",
              !reduceMotion && "origin-center animate-volume-bar"
            )}
            key={index}
            style={{
              height: `${Math.round(peak * 100)}%`,
              backgroundColor: BLUE,
              opacity: 0.8,
              animationDelay: reduceMotion
                ? undefined
                : `${(index % 10) * 0.08}s`,
              animationDuration: reduceMotion
                ? undefined
                : `${1.7 + (index % 6) * 0.16}s`,
            }}
          />
        );
      })}
    </span>
  );
}
