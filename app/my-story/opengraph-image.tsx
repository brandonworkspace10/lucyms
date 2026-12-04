import { renderOgImage } from "@/lib/og";

export const alt = "My Story — Coast to coast, one sunset at a time";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "My Story",
    title: "Coast to coast, one sunset at a time",
  });
}
