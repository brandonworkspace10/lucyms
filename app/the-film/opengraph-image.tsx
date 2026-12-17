import { renderOgImage } from "@/lib/og";

export const alt = "Films — Lucy on screen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({ eyebrow: "Films", title: "Lucy on screen" });
}
