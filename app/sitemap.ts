import type { MetadataRoute } from "next";
import { navItems, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...navItems.map((item) => item.href), "/booking"].filter(
    (route) => route !== "/checkout"
  );
  return routes.map((route) => ({
    url: new URL(route, site.url).toString(),
    changeFrequency: route === "/on-the-road" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
