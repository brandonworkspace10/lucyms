import { ShoppingBagIcon } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";

export function CartButton() {
  const className =
    "relative inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2";
  if (site.printifyStoreUrl) {
    return (
      <a
        aria-label="Open Lucy’s Printify store in a new tab"
        className={className}
        href={site.printifyStoreUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <ShoppingBagIcon aria-hidden="true" className="size-5" />
      </a>
    );
  }
  return (
    <Link
      aria-label="Merch shop"
      className="relative inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
      href="/wear-the-vibe"
    >
      <ShoppingBagIcon aria-hidden="true" className="size-5" />
    </Link>
  );
}
