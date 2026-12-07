"use client";

import { Dithering } from "@paper-design/shaders-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { DEFAULT_WAVE_TINT, type WaveTint } from "@/lib/backdrop-tint";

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
 * Fills the empty side behind the open mobile menu. Wave dither is rotated
 * so the crests face the panel (right). Color mirrors the page behind — no
 * fixed yellow/gold cast.
 */
export function MenuWaveBackdrop({
  className,
  tint = DEFAULT_WAVE_TINT,
}: {
  className?: string;
  tint?: WaveTint;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 bg-scrim/15 supports-backdrop-filter:bg-scrim/10 supports-backdrop-filter:backdrop-blur-[1px]" />
      <div
        className={cn("absolute inset-0", tint.blend)}
        style={{ opacity: tint.opacity }}
      >
        <Dithering
          colorBack="#00000000"
          colorFront={tint.hex}
          fit="cover"
          height="100%"
          key={tint.hex}
          rotation={90}
          scale={1.15}
          shape="wave"
          size={3}
          speed={reduceMotion ? 0 : 0.35}
          style={{ height: "100%", width: "100%" }}
          type="4x4"
          width="100%"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 50% at 80% 50%, ${tint.glow}, transparent 70%)`,
        }}
      />
    </div>
  );
}
