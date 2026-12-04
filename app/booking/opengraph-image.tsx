import { renderOgImage } from "@/lib/og";

export const alt = "Booking & Contact — Book Lucy Morningstar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Booking & Contact",
    title: "Book Lucy Morningstar",
  });
}
