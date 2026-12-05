export type GalleryCategory = "Live" | "Tour" | "Band";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  caption?: string;
}

export const galleryPublished = false;

// TODO: Replace placeholder SVGs with real photos (put them in /public/photos).
// Keep width/height matching the real image so the masonry grid doesn't shift while loading,
// and write alt text that describes what's actually in each photo.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "live-01",
    src: "/placeholders/gallery-live-01.svg",
    alt: "Lucy singing at the mic under warm stage lights (placeholder image)",
    width: 1200,
    height: 1500,
    category: "Live",
    caption: "TODO: caption — venue, city",
  },
  {
    id: "tour-01",
    src: "/placeholders/gallery-tour-01.svg",
    alt: "The tour van parked on a coastal highway at sunset (placeholder image)",
    width: 1600,
    height: 1067,
    category: "Tour",
    caption: "TODO: caption — somewhere on Highway 1",
  },
  {
    id: "band-01",
    src: "/placeholders/gallery-band-01.svg",
    alt: "The full band laughing together backstage (placeholder image)",
    width: 1200,
    height: 1200,
    category: "Band",
  },
  {
    id: "live-02",
    src: "/placeholders/gallery-live-02.svg",
    alt: "Crowd dancing in front of an outdoor beach stage (placeholder image)",
    width: 1600,
    height: 1067,
    category: "Live",
  },
  {
    id: "tour-02",
    src: "/placeholders/gallery-tour-02.svg",
    alt: "Guitar case and setlists on the van dashboard (placeholder image)",
    width: 1200,
    height: 1600,
    category: "Tour",
  },
  {
    id: "live-03",
    src: "/placeholders/gallery-live-03.svg",
    alt: "Lucy mid-strum with her acoustic guitar (placeholder image)",
    width: 1200,
    height: 1500,
    category: "Live",
  },
  {
    id: "band-02",
    src: "/placeholders/gallery-band-02.svg",
    alt: "Horn section playing a ska break (placeholder image)",
    width: 1600,
    height: 1067,
    category: "Band",
  },
  {
    id: "tour-03",
    src: "/placeholders/gallery-tour-03.svg",
    alt: "Campfire after a show with the van in the background (placeholder image)",
    width: 1200,
    height: 1200,
    category: "Tour",
  },
  {
    id: "live-04",
    src: "/placeholders/gallery-live-04.svg",
    alt: "Lucy waving to the crowd at the end of a set (placeholder image)",
    width: 1200,
    height: 1600,
    category: "Live",
  },
];

// TODO: Replace with a real band photo for the My Story page.
export const bandPhoto = {
  published: false,
  src: "/placeholders/band-photo.svg",
  alt: "Lucy Morningstar and her band standing together on a beach at golden hour (placeholder image)",
  width: 1600,
  height: 1067,
};

// TODO: Replace with a real hero photo (landscape, at least 2400px wide) — or set `video`
// to a short, muted MP4 loop in /public/video for a moving hero.
export const heroMedia = {
  published: false,
  image: {
    src: "/placeholders/hero.svg",
    alt: "Lucy Morningstar performing on a beach stage at sunset (placeholder image)",
  },
  video: null as string | null,
};
