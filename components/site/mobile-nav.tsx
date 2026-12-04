"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { NavLinks } from "@/components/site/nav-links";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button aria-label="Open menu" size="icon-xl" variant="ghost" />
        }
      >
        <MenuIcon className="size-6" />
      </SheetTrigger>
      <SheetContent
        className="gap-0 bg-background data-[side=right]:w-[88%]"
        side="right"
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and social links
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-4">
          <NavLinks onNavigate={() => setOpen(false)} orientation="vertical" />
        </nav>
        <div className="tie-dye-line h-1" />
        <div className="px-4 py-5">
          <p className="mb-2 px-2 font-semibold text-muted-foreground text-sm">
            Follow Lucy
          </p>
          <SocialLinks />
        </div>
      </SheetContent>
    </Sheet>
  );
}
