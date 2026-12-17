import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95, 100],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  // "My Story" was renamed to "About Me"; keep old links working.
  redirects: async () => [
    { source: "/my-story", destination: "/about-me", permanent: true },
  ],
};

export default nextConfig;
