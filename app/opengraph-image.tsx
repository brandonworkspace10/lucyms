import { renderOgImage } from "@/lib/og";

export const alt =
  "Island reggae, folk & ska — Lucy Morningstar — uplifting island reggae";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Island reggae, folk & ska",
    title: "Uplifting island reggae for the long road home",
  });
}
