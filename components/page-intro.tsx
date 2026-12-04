import type { ReactNode } from "react";
import { SectionHeader } from "@/components/section-header";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="tie-dye pointer-events-none absolute -top-40 -right-32 size-[28rem] animate-drift rounded-full opacity-35 blur-3xl sm:-right-16"
      />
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
