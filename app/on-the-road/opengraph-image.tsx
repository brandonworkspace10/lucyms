import { renderOgImage } from "@/lib/og";

export const alt = "Calendar — Upcoming shows";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Calendar",
    title: "Upcoming shows",
  });
}
