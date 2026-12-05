import type { BrandIconName } from "@/components/icons/brand-icon";

export const site = {
  name: "Lucy Morningstar",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucymorningstar.com",
  tagline: "Uplifting island reggae for the long road home.",
  description:
    "Lucy Morningstar is an independent artist blending island reggae, folk and ska — songs written on the road from New York to California, out of a van, under a lot of sunsets.",
  // TODO: Replace with Lucy's real booking/management inbox.
  bookingEmail: "booking@lucymorningstar.com",
  // TODO: Replace with a real social handle if you want Twitter/X card attribution.
  locale: "en_US",
} as const;

export const navItems = [
  { href: "/my-story", label: "My Story" },
  { href: "/moments", label: "Moments" },
  { href: "/wear-the-vibe", label: "Wear the Vibe" },
  { href: "/on-the-road", label: "On the Road" },
  { href: "/the-film", label: "The Film" },
  { href: "/checkout", label: "Checkout" },
] as const;

export interface SocialLink {
  name: string;
  href: string;
  icon: BrandIconName;
}

export const socials: SocialLink[] = [
  {
    name: "Spotify",
    href: "https://open.spotify.com/artist/0So46E4bG4OuoXn1h5Kmbz",
    icon: "spotify",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/lucymorningstarofficial/",
    icon: "instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@fireyguitar",
    icon: "youtube",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/LucyMorningstarMusic/",
    icon: "facebook",
  },
  {
    name: "Bandcamp",
    href: "https://lucymorningstar.bandcamp.com/music",
    icon: "bandcamp",
  },
  {
    name: "Linktree",
    href: "https://linktr.ee/lucymorningstarmusic",
    icon: "linktree",
  },
];

export const spotifyArtistId = "0So46E4bG4OuoXn1h5Kmbz";

/** Crisp artist photo for the Listen section. Replace with a higher-res file when available. */
export const listenPhoto = {
  src: "/photos/lucy-listen.jpg",
  alt: "Lucy Morningstar smiling with her acoustic guitar",
  width: 532,
  height: 640,
};

export const youtube = {
  channelId: "UCLFZLne3YHXzW6XJFbWHRlg",
  // Set to a video ID to pin a specific video on the homepage instead of the latest upload.
  pinnedVideoId: "TOiNR86JTPI" as string | null,
};
