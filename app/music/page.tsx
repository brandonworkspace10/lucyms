import type { Metadata } from "next";
import { AlbumCard } from "@/components/album-card";
import { PageIntro } from "@/components/page-intro";
import { SocialLinks } from "@/components/social-links";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { albums } from "@/content/albums";
import { socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Albums by Lucy Morningstar — island reggae, folk and ska, with full track lists.",
  alternates: { canonical: "/music" },
};

export default function MusicPage() {
  return (
    <>
      <PageIntro
        description="Every album, every song. Press play on Bandcamp, or find Lucy wherever you listen."
        eyebrow="Music"
        title="The albums"
        tone="sun"
        waves
      />
      <SunAccentSurface aria-label="Albums">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <SocialLinks
            className="mb-8 -ml-2"
            links={socials.filter((s) =>
              ["spotify", "bandcamp", "youtube"].includes(s.icon)
            )}
            showLabels
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, index) => (
              <li key={album.id}>
                <AlbumCard album={album} priority={index < 3} />
              </li>
            ))}
          </ul>
        </div>
      </SunAccentSurface>
    </>
  );
}
