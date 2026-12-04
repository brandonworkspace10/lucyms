"use client";

import {
  Loader2Icon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  Trash2Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { createCheckoutSession } from "@/app/actions";
import { useCart } from "@/components/cart/cart-provider";
import { TipJar } from "@/components/checkout/tip-jar";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { formatPrice, getProduct } from "@/content/products";

export function CheckoutView() {
  const { items, subtotal, ready, setQuantity, removeItem } = useCart();
  const [tipCents, setTipCents] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const total = subtotal + tipCents;
  const canCheckout = total > 0;

  const handleCheckout = () => {
    setError(null);
    startTransition(async () => {
      const result = await createCheckoutSession({ items, tipCents });
      if ("url" in result) {
        window.location.assign(result.url);
      } else {
        setError(result.error);
      }
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="flex flex-col gap-8">
        <section aria-labelledby="bag-title">
          <h2 className="mb-4 font-semibold text-xl" id="bag-title">
            Your bag
          </h2>
          {ready && items.length === 0 ? (
            <div className="flex flex-col items-start gap-4 rounded-3xl border-2 border-input border-dashed p-6 sm:p-8">
              <ShoppingBagIcon
                aria-hidden="true"
                className="size-8 text-brand"
              />
              <p className="text-lg">
                Your bag is empty — but you can still leave a tip below.
              </p>
              <Link
                className={buttonVariants({ variant: "outline", size: "lg" })}
                href="/wear-the-vibe"
              >
                Browse the merch
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border rounded-3xl bg-card ring-1 ring-border">
              {items.map((item) => {
                const product = getProduct(item.productId);
                if (!product) {
                  return null;
                }
                const lineLabel = `${product.name}, size ${item.size}`;
                return (
                  <li
                    className="flex gap-4 p-4 sm:p-5"
                    key={`${item.productId}-${item.size}`}
                  >
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-muted">
                      <Image
                        alt=""
                        className="object-cover"
                        fill
                        sizes="96px"
                        src={product.image.src}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold leading-snug">
                            {product.name}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            Size {item.size}
                          </p>
                        </div>
                        <p className="font-semibold tabular-nums">
                          {formatPrice(product.price * item.quantity)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-3">
                        <div className="flex items-center rounded-full border border-input">
                          <button
                            aria-label={`Decrease quantity of ${lineLabel}`}
                            className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                            onClick={() =>
                              setQuantity(
                                item.productId,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            type="button"
                          >
                            <MinusIcon aria-hidden="true" className="size-4" />
                          </button>
                          <span
                            aria-live="polite"
                            className="w-8 text-center font-semibold tabular-nums"
                          >
                            <span className="sr-only">Quantity </span>
                            {item.quantity}
                          </span>
                          <button
                            aria-label={`Increase quantity of ${lineLabel}`}
                            className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={item.quantity >= 10}
                            onClick={() =>
                              setQuantity(
                                item.productId,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            type="button"
                          >
                            <PlusIcon aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                        <button
                          aria-label={`Remove ${lineLabel}`}
                          className="flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
                          onClick={() => removeItem(item.productId, item.size)}
                          type="button"
                        >
                          <Trash2Icon aria-hidden="true" className="size-5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <TipJar onChange={setTipCents} value={tipCents} />
      </div>

      <aside
        aria-labelledby="summary-title"
        className="rounded-3xl bg-deep p-6 text-deep-foreground lg:sticky lg:top-24"
      >
        <h2 className="font-display text-2xl" id="summary-title">
          Order summary
        </h2>
        <dl className="mt-5 flex flex-col gap-3 text-deep-muted-foreground">
          <div className="flex justify-between">
            <dt>Merch</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Tip</dt>
            <dd className="tabular-nums">{formatPrice(tipCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{subtotal > 0 ? "Calculated at checkout" : "—"}</dd>
          </div>
          <div className="mt-2 flex justify-between border-deep-border border-t pt-4 font-bold text-deep-foreground text-xl">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>

        <Button
          className="mt-6 w-full"
          disabled={!canCheckout || pending}
          onClick={handleCheckout}
          size="xl"
        >
          {pending ? (
            <Loader2Icon aria-hidden="true" className="animate-spin" />
          ) : (
            <LockIcon aria-hidden="true" />
          )}
          {pending ? "Opening secure checkout…" : "Checkout securely"}
        </Button>
        {canCheckout ? null : (
          <p className="mt-3 text-center text-deep-muted-foreground text-sm">
            Add merch or choose a tip to continue.
          </p>
        )}
        <div aria-live="assertive">
          {error ? (
            <p className="mt-4 rounded-xl bg-deep-raised p-3 font-medium text-deep-accent text-sm">
              {error}
            </p>
          ) : null}
        </div>
        <p className="mt-4 text-center text-deep-muted-foreground text-sm">
          Payments are processed by Stripe. Card details never touch this site.
        </p>
      </aside>
    </div>
  );
}
