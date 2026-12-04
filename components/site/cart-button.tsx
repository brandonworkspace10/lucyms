"use client";

import { ShoppingBagIcon } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";

export function CartButton() {
  const { count, ready } = useCart();
  const label =
    ready && count > 0
      ? `Bag, ${count} ${count === 1 ? "item" : "items"}`
      : "Bag, empty";

  return (
    <Link
      aria-label={label}
      className="relative inline-flex size-11 items-center justify-center rounded-full transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
      href="/checkout"
    >
      <ShoppingBagIcon aria-hidden="true" className="size-5" />
      {ready && count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 font-bold text-[11px] text-primary-foreground tabular-nums leading-5"
        >
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </Link>
  );
}
