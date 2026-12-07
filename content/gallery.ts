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

// Footage: Mixkit "Sunset on the beach through leaves of a palm tree" (#44504),
// Mixkit Stock Video Free License — commercial use, no attribution required.
// Looped with a 1.5s crossfade; poster is the loop's first frame.
export const heroMedia = {
  poster: "/videos/hero-palms-poster.jpg",
  // Always serve the high-res loop end-to-end; 720 is last-resort fallback only.
  sources: [
    { src: "/videos/hero-palms-1080.webm", type: "video/webm" },
    { src: "/videos/hero-palms-1080.mp4", type: "video/mp4" },
    { src: "/videos/hero-palms-720.mp4", type: "video/mp4" },
  ],
};

// Story band clips (user uploads, 1280x720), each with a 1.0s loop fade.
// Page cycles A → B → C with a smooth 1.4s opacity crossfade.
export const storyClips = [
  {
    poster: "/videos/story-van-a-poster.jpg",
    sources: [
      { src: "/videos/story-van-a-720.mp4", type: "video/mp4" },
      { src: "/videos/story-van-a-720.webm", type: "video/webm" },
    ],
  },
  {
    poster: "/videos/story-van-b-poster.jpg",
    sources: [
      { src: "/videos/story-van-b-720.mp4", type: "video/mp4" },
      { src: "/videos/story-van-b-720.webm", type: "video/webm" },
    ],
  },
  {
    poster: "/videos/story-van-c-poster.jpg",
    sources: [
      { src: "/videos/story-van-c-720.mp4", type: "video/mp4" },
      { src: "/videos/story-van-c-720.webm", type: "video/webm" },
    ],
  },
] as const;
