import { CameraIcon } from "lucide-react";
import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PageIntro } from "@/components/page-intro";
import { SocialLinks } from "@/components/social-links";
import { galleryPhotos, galleryPublished } from "@/content/gallery";
import { socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Moments",
  description:
    "Live shows, life on tour and the band — photos from the road with Lucy Morningstar.",
  alternates: { canonical: "/moments" },
};

export default function MomentsPage() {
  return (
    <>
      <PageIntro
        description="Stage lights, roadside sunsets and the people who make the music. Open any photo to view it larger."
        eyebrow="Moments"
        title="Snapshots from the road"
      />
      <section
        aria-label="Photo gallery"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24"
      >
        {galleryPublished ? (
          <GalleryGrid photos={galleryPhotos} />
        ) : (
          <div className="relative overflow-hidden rounded-4xl bg-deep p-7 text-deep-foreground sm:p-10">
            <div
              aria-hidden="true"
              className="tie-dye absolute -right-20 -bottom-28 size-72 animate-tie-dye rounded-full opacity-25 blur-3xl"
            />
            <CameraIcon
              aria-hidden="true"
              className="relative size-10 text-deep-accent"
            />
            <h2 className="relative mt-5 font-display text-4xl">
              New moments are on the way
            </h2>
            <p className="relative mt-3 max-w-2xl text-deep-muted-foreground text-lg leading-relaxed">
              Fresh live photos and stories from the road are being gathered
              now. Follow Lucy for the newest stage lights, sunsets, and
              behind-the-scenes moments.
            </p>
          </div>
        )}
        <div className="mt-12 flex flex-col items-start gap-3 rounded-3xl bg-card p-6 ring-1 ring-border sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="font-semibold text-lg">
            More moments, every week, on Instagram and Facebook.
          </p>
          <SocialLinks
            className="-ml-3 sm:ml-0"
            links={socials.filter(
              (s) => s.icon === "instagram" || s.icon === "facebook"
            )}
            showLabels
          />
        </div>
      </section>
    </>
  );
}
