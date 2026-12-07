import type { ReactNode } from "react";
import { SectionGlow } from "@/components/section-glow";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Surface tone behind the intro — matches homepage bands. */
  tone?: "lagoon" | "coral" | "gold" | "sun" | "plain";
}

const SURFACE: Record<NonNullable<PageIntroProps["tone"]>, string> = {
  lagoon: "bg-teal-50",
  coral: "bg-hibiscus-50",
  gold: "bg-gold-200",
  sun: "bg-sun text-sun-foreground",
  plain: "bg-white",
};

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
  tone = "lagoon",
}: PageIntroProps) {
  return (
    <section className={cn("relative overflow-hidden", SURFACE[tone])}>
      {tone === "plain" ? null : <SectionGlow tone={tone} />}
      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:pb-14">
        <SectionHeader
          as="h1"
          description={description}
          eyebrow={eyebrow}
          title={title}
        />
        {children}
      </div>
    </section>
  );
}
