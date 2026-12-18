/**
 * Lucy's albums, newest first, shown on /music.
 *
 * To add an album, copy one entry and fill it in:
 * - cover: a Bandcamp image URL (https://f4.bcbits.com/img/...) or a file you
 *   put in public/photos/albums/ (e.g. "/photos/albums/new-album.jpg")
 * - link: where the "Listen" button goes (Bandcamp, Spotify, YouTube…)
 * - linkLabel: the button text, e.g. "Listen on Spotify"
 * - credit: only if it was released under another name (e.g. "Lucid Lion")
 *
 * Track lists below come from Lucy's Bandcamp (lucymorningstar.bandcamp.com).
 */
export interface Album {
  id: string;
  title: string;
  year: number;
  cover: string;
  link: string;
  linkLabel: string;
  credit?: string;
  tracks: string[];
}

export const albums: Album[] = [
  {
    id: "michigan",
    title: "Michigan",
    year: 2022,
    cover: "https://f4.bcbits.com/img/a3306293786_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/michigan",
    linkLabel: "Listen on Bandcamp",
    tracks: ["Song For You", "Gender Reveal Party", "Michigan"],
  },
  {
    id: "the-scientist-meets-lucy-morningstar",
    title: "The Scientist Meets Lucy Morningstar",
    year: 2022,
    cover: "https://f4.bcbits.com/img/a3045775448_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/the-scientist-meets-lucy-morningstar",
    linkLabel: "Listen on Bandcamp",
    tracks: [
      "Ska Song",
      "Better When You Were Here",
      "Here and Now",
      "Shameless",
      "Long Way Home",
      "What We're Searching For",
      "Tell Me That It's True",
    ],
  },
  {
    id: "the-scientist-meets-lucy-morningstar-the-dub-side",
    title: "The Scientist Meets Lucy Morningstar (The Dub Side)",
    year: 2022,
    cover: "https://f4.bcbits.com/img/a1927138312_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/the-scientist-meets-lucy-morningstar-the-dub-side",
    linkLabel: "Listen on Bandcamp",
    tracks: [
      "Ska Song",
      "Better When You Were Here",
      "Here and Now",
      "Shameless",
      "Long Way Home",
      "What We're Searching For",
      "Tell Me That It's True",
    ],
  },
  {
    id: "the-road-to-hana",
    title: "The Road To Hana",
    year: 2020,
    cover: "https://f4.bcbits.com/img/a0127975189_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/the-road-to-hana",
    linkLabel: "Listen on Bandcamp",
    tracks: [
      "Honolulu",
      "This Is Our Once Chance",
      "Holding Myself In",
      "Mahalo",
      "Bound to the Music",
    ],
  },
  {
    id: "what-is-beauty-in-the-eyes-of-the-bill-holder",
    title: "What is Beauty in the Eyes of the Bill-Holder?",
    year: 2014,
    cover: "https://f4.bcbits.com/img/a0684456829_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/what-is-beauty-in-the-eyes-of-the-bill-holder",
    linkLabel: "Listen on Bandcamp",
    tracks: [
      "Airplane Ship",
      "Tell Me That It's True",
      "Wake Up!",
      "All That I Have",
      "Vitalize",
      "And There You Stood Before Me",
      "Ethershell",
      "Phantastic Evening in Hell",
      "This is How You Make Me Feel",
      "Brand New Day",
      "Pixels of Me",
      "Wish",
      "Day Van Busters",
      "Cheerful",
    ],
  },
  {
    id: "strands-of-light",
    title: "Strands of Light",
    year: 2013,
    credit: "Lucid Lion",
    cover: "https://f4.bcbits.com/img/a2013439927_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/strands-of-light",
    linkLabel: "Listen on Bandcamp",
    tracks: [
      "Atmosphere",
      "Till the Sun Comes Up",
      "Apple Seed",
      "Down the Road",
      "Graveyards",
      "Edge of the World",
      "The Universe",
      "What Could Have Been",
      "Change Down",
      "Making Sense",
      "Sew Our Pockets",
      "Face the Day",
      "Revolution",
      "The Presence",
    ],
  },
  {
    id: "hot-air-balloon",
    title: "Hot Air Balloon",
    year: 2012,
    cover: "https://f4.bcbits.com/img/a2101985411_10.jpg",
    link: "https://lucymorningstar.bandcamp.com/album/hot-air-balloon",
    linkLabel: "Listen on Bandcamp",
    tracks: ["Apple Seed", "Psyreal", "Atmosphere", "Dancing with the Sun"],
  },
];
