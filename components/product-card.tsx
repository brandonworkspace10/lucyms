"use client";

import { ShoppingBagIcon } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/content/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  /** Compact cards hide the description (used on the homepage). */
  compact?: boolean;
  priority?: boolean;
}

export function ProductCard({
  product,
  compact = false,
  priority = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [showSizeError, setShowSizeError] = useState(false);
  const id = useId();
  const firstSizeRef = useRef<HTMLInputElement>(null);
  const errorId = `${id}-size-error`;

  const handleAdd = () => {
    if (!size) {
      setShowSizeError(true);
      firstSizeRef.current?.focus();
      return;
    }
    const result = addItem(product.id, size);
    if (result === "max") {
      toast.info(`Maximum quantity reached for ${product.name} (${size}).`);
      return;
    }
    toast.success(`${product.name} (${size}) added to your bag`, {
      description: "Quantity updated in your saved bag.",
    });
  };

  return (
    <article
      aria-labelledby={`${id}-name`}
      className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border"
    >
      <div className="relative aspect-[8/9] overflow-hidden bg-muted">
        <Image
          alt={product.image.alt}
          className="object-cover"
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={product.image.src}
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-semibold text-lg leading-snug" id={`${id}-name`}>
            {product.name}
          </h3>
          <p className="shrink-0 rounded-full bg-price-badge px-3 py-1 font-bold text-price-badge-foreground text-sm tabular-nums">
            {formatPrice(product.price)}
          </p>
        </div>
        {compact ? null : (
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        )}

        <fieldset
          aria-describedby={showSizeError ? errorId : undefined}
          className="mt-auto"
        >
          <legend className="mb-2 font-medium text-sm">
            Size{size ? `: ${size}` : ""}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <label className="relative" key={option}>
                <input
                  checked={size === option}
                  className="peer sr-only"
                  name={`${id}-size`}
                  onChange={() => {
                    setSize(option);
                    setShowSizeError(false);
                  }}
                  ref={option === product.sizes[0] ? firstSizeRef : undefined}
                  type="radio"
                  value={option}
                />
                <span
                  className={cn(
                    "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border px-3 font-semibold text-sm transition-colors duration-150",
                    "border-input bg-background hover:bg-accent",
                    "peer-checked:border-control-selected peer-checked:bg-control-selected peer-checked:text-control-selected-foreground",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-2"
                  )}
                >
                  {option}
                </span>
              </label>
            ))}
          </div>
          {showSizeError ? (
            <p
              className="mt-2 font-medium text-destructive text-sm"
              id={errorId}
              role="alert"
            >
              Pick a size first.
            </p>
          ) : null}
        </fieldset>

        <Button className="w-full" onClick={handleAdd} size="lg">
          <ShoppingBagIcon aria-hidden="true" data-icon="inline-start" />
          Add to bag
        </Button>
      </div>
    </article>
  );
}
