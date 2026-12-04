import { renderOgImage } from "@/lib/og";

export const alt = "Moments — Snapshots from the road";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Moments",
    title: "Snapshots from the road",
  });
}
