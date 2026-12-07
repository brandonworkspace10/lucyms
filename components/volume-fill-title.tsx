"use client";

import { VolumeBars } from "@/components/volume-bars";
import { cn } from "@/lib/utils";

/**
 * Title with a volume meter locked to the text width (inline-block, not
 * percentage-of-column — that was drawing a full-width blue line).
 */
export function VolumeFillTitle({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const letters = children.replace(/\s/g, "").length;

  return (
    <span className={cn("inline-block max-w-full", className)}>
      <span className="block">{children}</span>
      <VolumeBars
        barCount={Math.max(letters * 2, 20)}
        className="mt-1.5"
        heightClassName="h-2.5 sm:h-3"
      />
    </span>
  );
}
