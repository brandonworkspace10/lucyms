import type { Metadata } from "next";
import { InterviewCard } from "@/components/interview-card";
import { PageIntro } from "@/components/page-intro";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { interviews } from "@/content/interviews";

export const metadata: Metadata = {
  title: "Interviews",
  description:
    "Radio and podcast interviews with Lucy Morningstar — from Maui to the UK.",
  alternates: { canonical: "/interviews" },
};

export default function InterviewsPage() {
  return (
    <>
      <PageIntro
        description="Radio spots, podcasts, and conversations from the road."
        eyebrow="Interviews"
        title="In conversation"
        tone="sun"
        waves
      />
      <SunAccentSurface aria-label="Interview videos">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <ul className="grid gap-10 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-12">
            {interviews.map((interview, index) => (
              <InterviewCard
                index={index}
                interview={interview}
                key={interview.id}
              />
            ))}
          </ul>
        </div>
      </SunAccentSurface>
    </>
  );
}
