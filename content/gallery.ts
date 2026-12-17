export const galleryCategories = [
  "Live",
  "Studio",
  "Portraits",
  "Road & fans",
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  caption?: string;
}

export const galleryPublished = true;

// Photos live in /public/photos/gallery. Keep width/height matching the file so the
// masonry grid doesn't shift while loading.
export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "full-band-live",
    src: "/photos/gallery/full-band-live.jpg",
    alt: "Lucy singing and playing guitar on a lit-up stage with the full Lucy Morningstar Band, including saxophone, guitars and drums",
    width: 1202,
    height: 800,
    category: "Live",
    caption: "Lucy Morningstar Band, live",
  },
  {
    id: "bar-set-white-strat",
    src: "/photos/gallery/bar-set-white-strat.jpg",
    alt: "Lucy in a wide-brimmed hat smiling at the mic while playing a white electric guitar at an indoor gig",
    width: 1500,
    height: 2000,
    category: "Live",
  },
  {
    id: "family-show-selfie",
    src: "/photos/gallery/family-show-selfie.jpg",
    alt: "Lucy in a black hat taking a selfie in front of a big outdoor crowd of families sitting on the lawn before her show",
    width: 2000,
    height: 1500,
    category: "Live",
  },
  {
    id: "club-stage-green-lights",
    src: "/photos/gallery/club-stage-green-lights.jpg",
    alt: "Lucy playing electric guitar alone on a club stage under green and pink lights",
    width: 1024,
    height: 768,
    category: "Live",
  },
  {
    id: "studio-vocal-take",
    src: "/photos/gallery/studio-vocal-take.jpg",
    alt: "Lucy in headphones and a backwards cap singing into a studio microphone in front of guitar amps",
    width: 2000,
    height: 1500,
    category: "Studio",
  },
  {
    id: "studio-telecaster-bw",
    src: "/photos/gallery/studio-telecaster-bw.jpg",
    alt: "Black-and-white photo of Lucy laughing in headphones while playing a Telecaster in the studio",
    width: 1284,
    height: 1341,
    category: "Studio",
  },
  {
    id: "portrait-black-hat",
    src: "/photos/gallery/portrait-black-hat.jpg",
    alt: "Portrait of Lucy smiling in a black hat and black dress, holding an acoustic guitar",
    width: 1084,
    height: 1370,
    category: "Portraits",
  },
  {
    id: "portrait-in-the-grass",
    src: "/photos/gallery/portrait-in-the-grass.jpg",
    alt: "Black-and-white photo of Lucy laughing while lying in the grass in a sun hat and embroidered top",
    width: 1920,
    height: 1279,
    category: "Portraits",
    caption: "Photo: @entertainmentphotographyplus",
  },
  {
    id: "portrait-nylon-guitar",
    src: "/photos/gallery/portrait-nylon-guitar.jpg",
    alt: "Lucy smiling and hugging a nylon-string guitar by a sunny window",
    width: 720,
    height: 964,
    category: "Portraits",
  },
  {
    id: "street-yellow-telecaster",
    src: "/photos/gallery/street-yellow-telecaster.jpg",
    alt: "Lucy in a headscarf and blue dress playing a yellow Telecaster in the street beside a painted van",
    width: 466,
    height: 700,
    category: "Road & fans",
  },
  {
    id: "motorcycle-warehouse",
    src: "/photos/gallery/motorcycle-warehouse.jpg",
    alt: "Lucy in a green dress with her arms spread wide in a warehouse full of motorcycles",
    width: 2000,
    height: 1500,
    category: "Road & fans",
  },
  {
    id: "fan-jay-michael-comment",
    src: "/photos/gallery/fan-jay-michael-comment.jpg",
    alt: "Instagram post from radio host Jay Michael in Waco, Texas, wearing a Lucy Morningstar Band T-shirt with his guitar. He wrote: Hey @lucymorningstarofficial! Got the t-shirt! Absolutely love it! I'll wear it proudly! Happy to support you on your #guitar journey! Thank you for the sticker, it's going on my amp!",
    width: 1284,
    height: 2342,
    category: "Road & fans",
    caption: "Jay Michael got the tee — “I’ll wear it proudly!”",
  },
];

// TODO: Replace with a real band photo for the About Me page.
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
