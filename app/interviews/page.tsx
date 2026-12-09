import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SunAccentSurface } from "@/components/sun-accent-surface";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Lucy Morningstar interviews — coming soon.",
  alternates: { canonical: "/interviews" },
};

export default function InterviewsPage() {
  return (
    <>
      <PageIntro
        description="Conversations, features, and press with Lucy."
        eyebrow="Interviews"
        title="Coming soon"
        tone="sun"
        waves
      />
      <SunAccentSurface aria-label="Interviews">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Coming soon.
          </p>
        </div>
      </SunAccentSurface>
    </>
  );
}
