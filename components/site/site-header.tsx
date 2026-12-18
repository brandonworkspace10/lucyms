import { CartButton } from "@/components/site/cart-button";
import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { NavLinks } from "@/components/site/nav-links";
import { SocialLinks } from "@/components/social-links";

export function SiteHeader() {
  return (
    <>
      {/* Socials sit in their own strip so the menu has room for every tab. */}
      <div className="bg-deep text-deep-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-2 sm:justify-between sm:px-6">
          <p className="hidden font-semibold text-deep-muted-foreground text-xs uppercase tracking-[0.2em] sm:block">
            Follow Lucy
          </p>
          <SocialLinks className="gap-0" size="sm" tone="deep" />
        </div>
      </div>
      <header className="sticky top-0 z-40 border-border border-b bg-background/95 supports-backdrop-filter:bg-background/85 supports-backdrop-filter:backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18">
          <Logo wordmarkClassName="max-[359px]:hidden" />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-1">
            <CartButton />
            <div className="lg:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
