import type { Metadata, Viewport } from "next";
import { Figtree, Shrikhand } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Toaster } from "@/components/ui/sonner";
import { site, socials } from "@/content/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-shrikhand",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Island Reggae, Folk & Ska`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Lucy Morningstar",
    "island reggae",
    "reggae",
    "folk",
    "ska",
    "independent artist",
    "live music",
    "van life",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  other: {
    "music:musician":
      socials.find((social) => social.icon === "spotify")?.href ?? "",
  },
};

export const viewport: Viewport = {
  themeColor: "#064047",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${figtree.variable} ${shrikhand.variable}`} lang="en">
      <body className="flex min-h-svh flex-col antialiased">
        <a
          className="sr-only z-50 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          href="#main"
        >
          Skip to content
        </a>
        <CartProvider>
          <SiteHeader />
          <main className="flex-1" id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <Toaster position="bottom-center" theme="light" />
        </CartProvider>
      </body>
    </html>
  );
}
