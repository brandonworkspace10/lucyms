import { ClapperboardIcon } from "lucide-react";
import type { Metadata } from "next";
import { InterviewCard } from "@/components/interview-card";
import { PageIntro } from "@/components/page-intro";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { films } from "@/content/films";

export const metadata: Metadata = {
  title: "Films",
  description:
    "Short films, music videos and acting work from Lucy Morningstar, with a new film project on the way.",
  alternates: { canonical: "/the-film" },
};

export default function FilmsPage() {
  return (
    <>
      <PageIntro
        description="Short films, music videos and acting work, in front of and behind the camera."
        eyebrow="Films"
        title="Lucy on screen"
        tone="sun"
        waves
      />
      <SunAccentSurface aria-label="Film videos">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <ul className="grid gap-10 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-12">
            {films.map((film, index) => (
              <InterviewCard index={index} interview={film} key={film.id} />
            ))}
          </ul>

          <div className="mt-16 flex flex-col gap-4 rounded-4xl bg-deep p-7 text-deep-foreground sm:flex-row sm:items-center sm:gap-6 sm:p-10">
            <ClapperboardIcon
              aria-hidden="true"
              className="size-10 shrink-0"
              style={{ color: "#e07a30" }}
            />
            <div>
              <h2 className="font-display text-3xl">
                A new film is in the works
              </h2>
              <p className="mt-2 max-w-2xl text-deep-muted-foreground text-lg leading-relaxed">
                Lucy is currently working on a new film project. Details coming
                soon… stay tuned!
              </p>
            </div>
          </div>
        </div>
      </SunAccentSurface>
    </>
  );
}
