"use client";

import { Dithering } from "@paper-design/shaders-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );
}

/**
 * Top-of-Listen wave strip. Crests face down toward the Listen heading
 * (not up into the hero).
 */
export function ListenWaveBand({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 z-0 h-44 overflow-hidden sm:h-52 lg:h-60",
        className
      )}
    >
      <div className="absolute inset-0 opacity-45 mix-blend-soft-light">
        <Dithering
          colorBack="#00000000"
          colorFront="#8fd6e8"
          fit="cover"
          height="100%"
          rotation={180}
          scale={1.2}
          shape="wave"
          size={3}
          speed={reduceMotion ? 0 : 0.32}
          style={{ height: "100%", width: "100%" }}
          type="4x4"
          width="100%"
        />
      </div>
      {/* Keep the band translucent and only present near the heading. */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-sun" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 80% at 22% 70%, oklch(0.85 0.08 210 / 0.16), transparent 70%)",
        }}
      />
    </div>
  );
}
