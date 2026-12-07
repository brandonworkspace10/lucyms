import { film } from "@/content/film";
import { renderOgImage } from "@/lib/og";

export const alt = `Upcoming Films — ${film.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({ eyebrow: "Upcoming Films", title: film.title });
}
