import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Use "h1" for the page's main heading; defaults to "h2". */
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  /** "deep" for sections on the dark ink surface. */
  tone?: "light" | "deep";
  action?: ReactNode;
  id?: string;
  className?: string;
  /**
   * Accent under the title. Defaults to none (matches the first-three look).
   * Pass a node for a custom accent, or `"tie-dye"` for the rainbow line.
   */
  underline?: ReactNode | "tie-dye";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  align = "left",
  tone = "light",
  action,
  id,
  className,
  underline,
}: SectionHeaderProps) {
  const centered = align === "center";
  const accent =
    underline === "tie-dye" ? (
      <span
        aria-hidden="true"
        className={cn(
          "tie-dye-line mt-4 block h-1.5 w-20 rounded-full",
          centered && "mx-auto"
        )}
      />
    ) : (
      underline
    );
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        centered && "items-center text-center md:flex-col md:items-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow ? (
          <p
            className={cn(
              "mb-3 font-semibold text-sm uppercase tracking-[0.2em]",
              tone === "deep" ? "text-deep-accent" : "text-brand"
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <Heading
          className={cn(
            "font-display text-balance leading-[1.05]",
            Heading === "h1"
              ? "text-5xl sm:text-6xl lg:text-7xl"
              : "text-4xl sm:text-5xl",
            tone === "deep" ? "text-deep-foreground" : "text-foreground"
          )}
          id={id}
        >
          {title}
        </Heading>
        {accent}
        {description ? (
          <div
            className={cn(
              "mt-5 text-lg leading-relaxed",
              tone === "deep"
                ? "text-deep-muted-foreground"
                : "text-muted-foreground"
            )}
          >
            {description}
          </div>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
