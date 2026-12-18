import type { BrandIconName } from "@/components/icons/brand-icon";

export const site = {
  name: "Lucy Morningstar",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucymorningstar.com",
  tagline: "Uplifting island reggae for the long road home.",
  description:
    "Lucy Morningstar is an independent artist blending island reggae, folk and ska — songs written on the road from New York to California, out of a van, under a lot of sunsets.",
  bookingEmail: "lucymorningstarmusic@gmail.com",
  locale: "en_US",
  printifyStoreUrl: process.env.NEXT_PUBLIC_PRINTIFY_STORE_URL || null,
  // TODO: paste Lucy's Patreon link here, e.g. "https://www.patreon.com/…".
  // Until then the Donate page shows "Patreon link coming soon".
  patreonUrl: null as string | null,
} as const;

export const navItems = [
  { href: "/about-me", label: "About Me" },
  { href: "/music", label: "Music" },
  { href: "/wear-the-vibe", label: "Merch" },
  { href: "/on-the-road", label: "Calendar" },
  { href: "/gallery", label: "Gallery" },
  { href: "/interviews", label: "Interviews" },
  { href: "/the-film", label: "Films" },
  { href: "/donate", label: "Donate" },
  { href: "/booking", label: "Get in touch" },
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
    name: "Snapchat",
    href: "https://www.snapchat.com/add/lucid_lion",
    icon: "snapchat",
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
    name: "GigSalad",
    href: "https://www.gigsalad.com/lucy_morningstar",
    icon: "gigsalad",
  },
  {
    name: "Linktree",
    href: "https://linktr.ee/lucymorningstarmusic",
    icon: "linktree",
  },
];

export const spotifyArtistId = "0So46E4bG4OuoXn1h5Kmbz";
export const spotifyArtistPhoto = "/photos/lucy-spotify.jpg";

export const youtube = {
  channelId: "UCLFZLne3YHXzW6XJFbWHRlg",
  // Set to a video ID to pin a specific video on the homepage instead of the latest upload.
  pinnedVideoId: "TOiNR86JTPI" as string | null,
};
