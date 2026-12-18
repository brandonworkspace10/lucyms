/** Shared merch types (safe for client components). Data comes from Printful. */
export interface MerchVariant {
  /** Printful sync variant id. */
  id: number;
  size: string;
  /** Price in cents. */
  price: number;
  available: boolean;
}

export interface MerchColor {
  name: string;
  /** Swatch colour, e.g. "#1b1b1b", when Printful provides one. */
  hex: string | null;
  image: string | null;
  variants: MerchVariant[];
}

export interface MerchProduct {
  id: string;
  name: string;
  currency: string;
  /** Lowest and highest price across all variants, in cents. */
  minPrice: number;
  maxPrice: number;
  colors: MerchColor[];
}

export const formatPrice = (cents: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);

/** Hosts next/image may optimize (must match next.config.ts). */
export function isOptimizableImage(src: string) {
  try {
    const { hostname } = new URL(src);
    return (
      hostname === "printful.com" ||
      hostname.endsWith(".printful.com") ||
      hostname.endsWith(".amazonaws.com")
    );
  } catch {
    return false;
  }
}
