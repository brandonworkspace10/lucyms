import { renderOgImage } from "@/lib/og";

export const alt = "About Me — Music, entertainment, film and adventure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "About Me",
    title: "Following the music, chasing the sunshine",
  });
}
