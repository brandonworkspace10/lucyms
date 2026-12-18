"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
/** A Printful variant in the bag, with what it looked like when added. */
export interface CartItem {
  variantId: number;
  name: string;
  color: string;
  size: string;
  /** Cents, for display only — a checkout must re-price on the server. */
  price: number;
  quantity: number;
}

export type NewCartItem = Omit<CartItem, "quantity">;

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  /** False during server render and hydration, before the saved cart is read. */
  ready: boolean;
  addItem: (item: NewCartItem) => "added" | "max";
  setQuantity: (variantId: number, quantity: number) => void;
  removeItem: (variantId: number) => void;
  clear: () => void;
}

const STORAGE_KEY = "lm-cart-v2";
const MAX_QUANTITY = 10;
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY;

function readCart(): CartItem[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed: unknown = JSON.parse(raw ?? "[]");
      cachedItems = Array.isArray(parsed)
        ? (parsed as CartItem[]).filter(
            (item) => typeof item?.variantId === "number"
          )
        : EMPTY;
    } catch {
      cachedItems = EMPTY;
    }
  }
  return cachedItems;
}

function writeCart(update: (items: CartItem[]) => CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(update(readCart())));
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const noopSubscribe = () => () => undefined;

const actions = {
  addItem(item: NewCartItem) {
    const existing = readCart().find(
      (line) => line.variantId === item.variantId
    );
    if (existing?.quantity === MAX_QUANTITY) {
      return "max" as const;
    }
    writeCart((items) =>
      existing
        ? items.map((line) =>
            line.variantId === item.variantId
              ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) }
              : line
          )
        : [...items, { ...item, quantity: 1 }]
    );
    return "added" as const;
  },
  setQuantity(variantId: number, quantity: number) {
    writeCart((items) =>
      quantity <= 0
        ? items.filter((line) => line.variantId !== variantId)
        : items.map((line) =>
            line.variantId === variantId
              ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) }
              : line
          )
    );
  },
  removeItem(variantId: number) {
    writeCart((items) => items.filter((line) => line.variantId !== variantId));
  },
  clear() {
    writeCart(() => EMPTY);
  },
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, readCart, () => EMPTY);
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return { items, count, subtotal, ready, ...actions };
  }, [items, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
