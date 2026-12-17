export interface Interview {
  id: string;
  title: string;
  outlet: string;
  videoId: string;
}

/**
 * Curated interviews only — stronger radio / podcast / press conversations.
 * Skipped: Lucy-as-host (Becky Daly), sequels, and thinner one-offs.
 */
export const interviews: Interview[] = [
  {
    id: "scot-albertson",
    title: "Dedication Around the Nation",
    outlet: "Interview with Scot Albertson",
    videoId: "ClPNWtuhYyo",
  },
  {
    id: "kaku-maui",
    title: "KAKU 88.5 FM — Maui, Hawaii",
    outlet: "Lucy Morningstar Band live interview",
    videoId: "A0-pIi7bvb8",
  },
  {
    id: "jay-michael",
    title: "The Jay Michael Show",
    outlet: "Interview",
    videoId: "Bcob-w2Nff4",
  },
  {
    id: "heart-of-love",
    title: "Heart of Love Radio",
    outlet: "Live on air in the UK",
    videoId: "CTca6IqvvSk",
  },
  {
    id: "record-machine",
    title: "The Record Machine Show",
    outlet: "Interview",
    videoId: "JXBpNt4ycQI",
  },
  {
    id: "jess-ska-kid",
    title: "Jess the Ska Kid Podcast",
    outlet: "Interview",
    videoId: "gUgklSemoNY",
  },
  {
    id: "kcsb",
    title: "91.9 FM KCSB Santa Barbara",
    outlet: "On-air interview",
    videoId: "lQlKLz9SfXw",
  },
  {
    id: "yetu-grind",
    title: "Yetu Grind",
    outlet: "Interview in the UK",
    videoId: "JmPyBrhLFPI",
  },
];
