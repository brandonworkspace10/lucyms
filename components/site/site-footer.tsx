import Link from "next/link";
import { SignupForm } from "@/components/forms/signup-form";
import { Logo } from "@/components/site/logo";
import { SocialLinks } from "@/components/social-links";
import { navItems, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-deep text-deep-foreground">
      <div aria-hidden="true" className="tie-dye-line h-1.5" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:py-20">
        <div className="max-w-md scroll-mt-24" id="newsletter">
          <h2 className="font-display text-3xl sm:text-4xl">
            Join the road crew
          </h2>
          <p className="mt-3 text-deep-muted-foreground text-lg leading-relaxed">
            Tour dates before they’re announced, new songs before anyone else,
            and the occasional postcard from the van. No spam, ever.
          </p>
          <SignupForm
            buttonLabel="Count me in"
            className="mt-6"
            helperText="One or two emails a month. Unsubscribe anytime."
            list="newsletter"
            tone="deep"
          />
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold text-deep-accent text-sm uppercase tracking-[0.2em]">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col">
            {[
              { href: "/", label: "Home" },
              ...navItems,
              { href: "/booking", label: "Booking & Contact" },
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
          <Logo className="[&_span]:text-base" tone="deep" />
          <p>
            © {year} {site.name}. Made with sunshine on the road.
          </p>
        </div>
      </div>
    </footer>
  );
}
