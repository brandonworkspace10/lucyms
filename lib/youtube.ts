import "server-only";
import { youtube } from "@/content/site";

export interface YouTubeVideo {
  id: string;
  title: string;
}

const VIDEO_ID_RE = /<yt:videoId>([^<]+)<\/yt:videoId>/;
const TITLE_RE = /<title>([^<]+)<\/title>/;

const decodeEntities = (text: string) =>
  text
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");

/** Latest upload from the channel's public RSS feed, refreshed hourly. */
export async function getLatestVideo(): Promise<YouTubeVideo | null> {
  if (youtube.pinnedVideoId) {
    return { id: youtube.pinnedVideoId, title: "Latest video" };
  }
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${youtube.channelId}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) {
      return null;
    }
    const xml = await res.text();
    const entry = xml.split("<entry>")[1];
    const id = entry?.match(VIDEO_ID_RE)?.[1];
    const title = entry?.match(TITLE_RE)?.[1];
    return id ? { id, title: decodeEntities(title ?? "Latest video") } : null;
  } catch {
    return null;
  }
}
