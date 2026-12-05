import { CartButton } from "@/components/site/cart-button";
import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { NavLinks } from "@/components/site/nav-links";
import { SocialLinks } from "@/components/social-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-border border-b bg-background/95 supports-backdrop-filter:bg-background/85 supports-backdrop-filter:backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18">
        <Logo className="[&>span]:hidden min-[360px]:[&>span]:inline" />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-1">
          <SocialLinks className="hidden gap-0 xl:flex" size="sm" />
          <CartButton />
          <div className="lg:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
