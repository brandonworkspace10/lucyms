import Link from "next/link";
import { SectionGlow } from "@/components/section-glow";
import { Logo } from "@/components/site/logo";
import { SocialLinks } from "@/components/social-links";
import { navItems, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-deep text-deep-foreground">
      <SectionGlow tone="deep" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <nav aria-label="Footer">
          <h2 className="font-semibold text-deep-accent text-sm uppercase tracking-[0.2em]">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col">
            {[
              { href: "/", label: "Home" },
              ...navItems,
            ].map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex min-h-11 items-center text-deep-foreground underline-offset-4 hover:text-deep-accent hover:underline focus-visible:outline-2 focus-visible:outline-deep-accent"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-deep-accent text-sm uppercase tracking-[0.2em]">
            Listen & follow
          </h2>
          <SocialLinks
            className="mt-3 -ml-3 flex-col items-start"
            showLabels
            tone="deep"
          />
          <p className="mt-6 text-deep-muted-foreground">
            Booking a show or a production project?{" "}
            <Link
              className="font-semibold text-deep-foreground underline underline-offset-4 hover:text-deep-accent"
              href="/booking"
            >
              Get in touch
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="border-deep-border border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-deep-muted-foreground text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo tone="deep" wordmarkClassName="text-base" />
          <p>
            © {year} {site.name}. Made with sunshine on the road.
          </p>
        </div>
      </div>
    </footer>
  );
}
