import { cn } from "@/lib/utils";

/**
 * Sitewide complementary orange (Listen / sun family, hue ~40–45).
 * Every section keeps its own base; fades use this one accent for consistency.
 */
const ORANGE = {
  soft: "oklch(0.92 0.08 45)",
  mid: "oklch(0.88 0.12 42)",
  rich: "oklch(0.82 0.14 40)",
  deep: "oklch(0.78 0.13 38)",
} as const;

const GLOWS = {
  sun: [
    `radial-gradient(90% 70% at 20% 15%, ${ORANGE.mid} / 0.55, transparent 60%)`,
    `radial-gradient(80% 65% at 85% 80%, ${ORANGE.rich} / 0.4, transparent 55%)`,
    `linear-gradient(180deg, ${ORANGE.soft} / 0.35, ${ORANGE.mid} / 0.2)`,
  ],
  // Same orange family as Listen — no yellow-gold drift.
  gold: [
    `radial-gradient(80% 60% at 15% 20%, ${ORANGE.mid} / 0.4, transparent 60%)`,
    `radial-gradient(70% 55% at 90% 75%, ${ORANGE.rich} / 0.28, transparent 55%)`,
    `linear-gradient(180deg, ${ORANGE.soft} / 0.3, transparent 55%)`,
  ],
  // Teal/lagoon base + complementary orange fade.
  lagoon: [
    `radial-gradient(85% 65% at 18% 20%, ${ORANGE.mid} / 0.28, transparent 58%)`,
    `radial-gradient(75% 60% at 88% 78%, ${ORANGE.rich} / 0.2, transparent 55%)`,
    "linear-gradient(180deg, oklch(0.975 0.027 204.3 / 0.45), transparent 70%)",
  ],
  // Coral/sun-adjacent — stay in orange, not hibiscus pink.
  coral: [
    `radial-gradient(85% 65% at 22% 18%, ${ORANGE.mid} / 0.45, transparent 58%)`,
    `radial-gradient(70% 55% at 90% 80%, ${ORANGE.rich} / 0.32, transparent 55%)`,
    `linear-gradient(180deg, ${ORANGE.soft} / 0.35, oklch(0.9 0.1 36 / 0.18))`,
  ],
  // Brand teal #4F888E + complementary orange fade (Explore / Films / footer).
  deep: [
    `radial-gradient(95% 75% at 14% 18%, ${ORANGE.mid} / 0.22, transparent 62%)`,
    `radial-gradient(85% 65% at 90% 80%, ${ORANGE.rich} / 0.18, transparent 58%)`,
    `linear-gradient(160deg, ${ORANGE.soft} / 0.14 0%, transparent 50%)`,
  ],
} as const;

export type SectionGlowTone = keyof typeof GLOWS;

/** Soft radiant wash used across tonal bands so sections feel like one system. */
export function SectionGlow({
  tone,
  className,
}: {
  tone: SectionGlowTone;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ background: GLOWS[tone].join(", ") }}
    />
  );
}
