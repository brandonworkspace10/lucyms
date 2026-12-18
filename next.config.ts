import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95, 100],
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      // Bandcamp album covers (content/albums.ts)
      { protocol: "https", hostname: "f4.bcbits.com" },
      // Printful product mockups (see isOptimizableImage in lib/merch.ts)
      { protocol: "https", hostname: "printful.com" },
      { protocol: "https", hostname: "**.printful.com" },
      { protocol: "https", hostname: "**.amazonaws.com" },
    ],
  },
  // "My Story" was renamed to "About Me"; keep old links working.
  redirects: async () => [
    { source: "/my-story", destination: "/about-me", permanent: true },
  ],
};

export default nextConfig;
