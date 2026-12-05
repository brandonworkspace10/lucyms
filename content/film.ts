// TODO: Replace every field in this file with the real film details.
export const film = {
  published: false,
  title: "Morningstar: Songs from the Road",
  logline:
    "A singer, a van and ten thousand miles of coastline — the story behind the songs.",
  // TODO: Set to the trailer's YouTube video ID (the part after "v=" in the URL).
  trailerYouTubeId: null as string | null,
  poster: {
    src: "/placeholders/film-poster.svg",
    alt: "Film key art: a van driving toward a giant setting sun (placeholder image)",
  },
  synopsis: [
    "TODO: Real synopsis. When Lucy Morningstar left New York with a guitar, a handful of songs and a van she wasn't sure would make it past Pennsylvania, she didn't plan on making a film.",
    "Shot over years of touring, the film follows the band from basement shows to beach festivals — through breakdowns (mechanical and otherwise), roadside jam sessions and the people who kept them going.",
    "It's a film about choosing joy on purpose, and about how island rhythms found a home in a girl from the East Coast.",
  ],
  details: [
    { label: "Runtime", value: "TODO — e.g. 84 minutes" },
    { label: "Director", value: "TODO" },
    { label: "Release", value: "TODO — e.g. Spring 2027" },
  ],
  screenings: [
    {
      id: "premiere",
      date: "TODO — date",
      event: "World premiere (placeholder)",
      location: "TODO — festival or theater, city",
      url: null as string | null,
    },
    {
      id: "tour-screening",
      date: "TODO — date",
      event: "Screening + acoustic set (placeholder)",
      location: "TODO — venue, city",
      url: null as string | null,
    },
  ],
};
