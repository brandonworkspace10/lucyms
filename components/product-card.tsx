"use client";

import { ShoppingBagIcon } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import {
  formatPrice,
  isOptimizableImage,
  type MerchProduct,
} from "@/lib/merch";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: MerchProduct;
  priority?: boolean;
}

const optionClass = cn(
  "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border px-3 font-semibold text-sm transition-colors duration-150",
  "border-input bg-background hover:bg-accent",
  "peer-checked:border-control-selected peer-checked:bg-control-selected peer-checked:text-control-selected-foreground",
  "peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-2",
  "peer-disabled:cursor-not-allowed peer-disabled:line-through peer-disabled:opacity-40"
);

function priceLabel(min: number, max: number, currency: string) {
  return min === max
    ? formatPrice(min, currency)
    : `From ${formatPrice(min, currency)}`;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [showSizeError, setShowSizeError] = useState(false);
  const id = useId();
  const firstSizeRef = useRef<HTMLInputElement>(null);
  const errorId = `${id}-size-error`;

  const color = product.colors[colorIndex] ?? product.colors[0];
  const variant = color.variants.find((v) => v.size === size && v.available);
  const colorPrices = color.variants.map((v) => v.price);
  const price = variant
    ? formatPrice(variant.price, product.currency)
    : priceLabel(
        Math.min(...colorPrices),
        Math.max(...colorPrices),
        product.currency
      );
  const singleSize = color.variants.length === 1;

  const chooseColor = (index: number) => {
    setColorIndex(index);
    const next = product.colors[index];
    // Keep the chosen size if the new colour has it in stock.
    if (!next.variants.some((v) => v.size === size && v.available)) {
      setSize(null);
    }
  };

  const handleAdd = () => {
    const chosen =
      variant ??
      (singleSize && color.variants[0].available ? color.variants[0] : null);
    if (!chosen) {
      setShowSizeError(true);
      firstSizeRef.current?.focus();
      return;
    }
    const label = `${product.name} (${color.name}${singleSize ? "" : `, ${chosen.size}`})`;
    const result = addItem({
      variantId: chosen.id,
      name: product.name,
      color: color.name,
      size: chosen.size,
      price: chosen.price,
    });
    if (result === "max") {
      toast.info(`Maximum quantity reached for ${label}.`);
      return;
    }
    toast.success(`${label} added to your bag`);
  };

  return (
    <article
      aria-labelledby={`${id}-name`}
      className="flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border"
    >
      <div className="relative aspect-[8/9] overflow-hidden bg-white">
        {color.image ? (
          <Image
            alt={`${product.name} in ${color.name}`}
            className="object-contain p-3 transition-opacity duration-300"
            fill
            key={color.image}
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={color.image}
            unoptimized={!isOptimizableImage(color.image)}
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-muted">
            <ShoppingBagIcon
              aria-hidden="true"
              className="size-12 opacity-40"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-semibold text-lg leading-snug" id={`${id}-name`}>
            {product.name}
          </h3>
          <p className="shrink-0 rounded-full bg-price-badge px-3 py-1 font-bold text-price-badge-foreground text-sm tabular-nums">
            {price}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          {product.colors.length > 1 ? (
            <fieldset>
              <legend className="mb-2 font-medium text-sm">
                Color: <span className="font-normal">{color.name}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((option, index) => (
                  <label
                    className="relative"
                    key={option.name}
                    title={option.name}
                  >
                    <input
                      checked={index === colorIndex}
                      className="peer sr-only"
                      name={`${id}-color`}
                      onChange={() => chooseColor(index)}
                      type="radio"
                      value={option.name}
                    />
                    <span className="sr-only">{option.name}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-11 cursor-pointer items-center justify-center rounded-full ring-1 ring-border transition-shadow duration-150",
                        "peer-checked:ring-2 peer-checked:ring-control-selected peer-checked:ring-offset-2 peer-checked:ring-offset-card",
                        "peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-4"
                      )}
                    >
                      <span
                        className="size-8 rounded-full shadow-inner ring-1 ring-black/10"
                        style={{
                          background:
                            option.hex ??
                            "conic-gradient(#e07a30, #4f888e, #f5c26b, #e07a30)",
                        }}
                      />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : (
            <p className="font-medium text-sm">
              Color: <span className="font-normal">{color.name}</span>
            </p>
          )}

          {singleSize ? null : (
            <fieldset aria-describedby={showSizeError ? errorId : undefined}>
              <legend className="mb-2 font-medium text-sm">
                Size{size ? `: ${size}` : ""}
              </legend>
              <div className="flex flex-wrap gap-2">
                {color.variants.map((option, index) => (
                  <label className="relative" key={option.id}>
                    <input
                      checked={size === option.size}
                      className="peer sr-only"
                      disabled={!option.available}
                      name={`${id}-size`}
                      onChange={() => {
                        setSize(option.size);
                        setShowSizeError(false);
                      }}
                      ref={index === 0 ? firstSizeRef : undefined}
                      type="radio"
                      value={option.size}
                    />
                    <span className={optionClass}>
                      {option.size}
                      {option.available ? null : (
                        <span className="sr-only"> (sold out)</span>
                      )}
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
          )}

          <Button className="w-full" onClick={handleAdd} size="lg">
            <ShoppingBagIcon aria-hidden="true" data-icon="inline-start" />
            Add to bag
          </Button>
        </div>
      </div>
    </article>
  );
}
