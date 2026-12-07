import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { SectionGlow } from "@/components/section-glow";
import { cn } from "@/lib/utils";

/** Same sun orange as page intros, with pink + light-green corners (no waves). */
export function SunAccentSurface({
  children,
  className,
  ...props
}: {
  children: ReactNode;
} & ComponentPropsWithoutRef<"section">) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-sun text-sun-foreground",
        className
      )}
      {...props}
    >
      <SectionGlow tone="sun" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(95% 80% at 0% 0%, #ffc9cc 0%, transparent 55%)",
            "radial-gradient(90% 75% at 100% 100%, #b8e0c8 0%, transparent 52%)",
          ].join(", "),
        }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
