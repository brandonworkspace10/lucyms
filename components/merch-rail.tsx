import type { ReactNode } from "react";
import {
  ClothingRailHero,
  type RailGarment,
} from "@/components/clothing-rail-hero";
import { cn } from "@/lib/utils";

const PREVIEW_DETAILS = ["Preview illustration", "Coming soon"];

const garments: RailGarment[] = [
  {
    id: "lm-tie-dye-hoodie",
    name: "LM Tie-Dye Quality Hoodie",
    description: "Heavyweight hoodie in sunset swirls.",
    kind: "hoodie",
    color: "var(--color-coral-500)",
    trim: "var(--color-gold-300)",
    tag: "Soon",
    details: PREVIEW_DETAILS,
  },
  {
    id: "lm-quality-sleeveless",
    name: "LM Quality Sleeveless",
    description: "Lightweight tee for sunny stages and beach sets.",
    kind: "tee",
    color: "var(--color-sand-200)",
    trim: "var(--color-sand-400)",
    details: PREVIEW_DETAILS,
  },
  {
    id: "lm-tie-dye-hoodie-1",
    name: "LM Tie-Dye Quality Hoodie 1",
    description: "The second dye run in deeper ocean tones.",
    kind: "hoodie",
    color: "var(--color-teal-700)",
    trim: "var(--color-teal-900)",
    tag: "Soon",
    details: PREVIEW_DETAILS,
  },
  {
    id: "lm-sleeveless-1",
    name: "LM Sleeveless 1",
    description: "The alternate colorway with a tie-dye LM print.",
    kind: "tee",
    color: "var(--color-gold-300)",
    trim: "var(--color-coral-400)",
    details: PREVIEW_DETAILS,
  },
];

interface MerchRailProps {
  action?: ReactNode;
  className?: string;
}

export function MerchRail({ action, className }: MerchRailProps) {
  return (
    <ClothingRailHero
      action={action}
      aria-label="Merch preview"
      autoplay
      caption="A first look at the drop. Pick a piece to turn it around."
      className={cn("rounded-4xl shadow-card ring-1 ring-border", className)}
      items={garments}
    />
  );
}
