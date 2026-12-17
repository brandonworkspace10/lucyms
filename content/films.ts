import type { VideoCardItem } from "@/components/interview-card";

export interface FilmCredit extends VideoCardItem {
  id: string;
}

const featuredReelId = "hQG5iKUEQIY";

/** Shown on the homepage Films teaser. */
export const featuredReel = {
  title: "Lucy Morningstar — Acting Reel 2021",
  videoId: featuredReelId,
};

/** Lucy's film work, newest-feeling first. Video IDs are from her YouTube channel. */
export const films: FilmCredit[] = [
  {
    id: "natalia-wolf",
    title: "Natalia Wolf",
    outlet: "Short film, 2021",
    videoId: "lpb3l68ghEc",
  },
  {
    id: "acting-reel-2021",
    title: "Acting Reel",
    outlet: "2021",
    videoId: featuredReelId,
  },
  {
    id: "precious-love",
    title: "Precious Love",
    outlet: "Music video",
    videoId: "Emkv0Wywsg8",
  },
  {
    id: "end-of-maze",
    title: "End of Maze",
    outlet: "Lucy Morningstar",
    videoId: "J-CmvDShkmA",
  },
  {
    id: "the-laundromat",
    title: "The Laundromat",
    outlet: "Lucy appears in the opening scene",
    videoId: null,
  },
];
