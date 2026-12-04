import { renderOgImage } from "@/lib/og";

export const alt = "Wear the Vibe — Official merch";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Wear the Vibe",
    title: "Official merch",
  });
}
