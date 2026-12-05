"use client";

import { HeartHandshakeIcon, Loader2Icon, LockIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { createCheckoutSession } from "@/app/actions";
import { TipJar } from "@/components/checkout/tip-jar";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/content/products";

export function CheckoutView() {
  const [tipCents, setTipCents] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const canCheckout = tipCents > 0;

  const handleCheckout = () => {
    setError(null);
    startTransition(async () => {
      const result = await createCheckoutSession({ items: [], tipCents });
      if ("url" in result) {
        window.location.assign(result.url);
      } else {
        setError(result.error);
      }
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="flex flex-col gap-6">
        <div className="rounded-3xl bg-card p-6 ring-1 ring-border sm:p-8">
          <HeartHandshakeIcon
            aria-hidden="true"
            className="size-9 text-brand"
          />
          <h2 className="mt-4 font-display text-3xl">
            A little fuel for the road
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Tips go directly toward recording, strings, gas, and the practical
            work of keeping independent music moving. They are never required.
          </p>
        </div>
        <TipJar disabled={pending} onChange={setTipCents} value={tipCents} />
      </div>

      <aside
        aria-labelledby="summary-title"
        className="rounded-3xl bg-deep p-6 text-deep-foreground lg:sticky lg:top-24"
      >
        <h2 className="font-display text-2xl" id="summary-title">
          Support summary
        </h2>
        <dl className="mt-5 flex flex-col gap-3 text-deep-muted-foreground">
          <div className="flex justify-between">
            <dt>Your support</dt>
            <dd className="tabular-nums">{formatPrice(tipCents)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-deep-border border-t pt-4 font-bold text-deep-foreground text-xl">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatPrice(tipCents)}</dd>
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
          {pending ? "Opening secure checkout…" : "Support Lucy securely"}
        </Button>
        {canCheckout ? null : (
          <p className="mt-3 text-center text-deep-muted-foreground text-sm">
            Choose an amount to continue.
          </p>
        )}
        <div aria-live="assertive">
          {error ? (
            <p className="mt-4 rounded-xl bg-deep-raised p-3 font-medium text-danger-on-deep text-sm">
              {error}
            </p>
          ) : null}
        </div>
        <p className="mt-4 text-center text-deep-muted-foreground text-sm">
          Secure payment by Stripe. Card details never touch this site.
        </p>
      </aside>
    </div>
  );
}
