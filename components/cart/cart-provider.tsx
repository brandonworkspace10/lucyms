"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { getProduct } from "@/content/products";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  /** False during server render and hydration, before the saved cart is read. */
  ready: boolean;
  addItem: (productId: string, size: string) => "added" | "max";
  setQuantity: (productId: string, size: string, quantity: number) => void;
  removeItem: (productId: string, size: string) => void;
  clear: () => void;
}

const STORAGE_KEY = "lm-cart-v1";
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
        ? (parsed as CartItem[]).filter((item) => getProduct(item.productId))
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

const sameLine = (item: CartItem, productId: string, size: string) =>
  item.productId === productId && item.size === size;

const actions = {
  addItem(productId: string, size: string) {
    const existing = readCart().find((item) => sameLine(item, productId, size));
    if (existing?.quantity === MAX_QUANTITY) {
      return "max" as const;
    }
    writeCart((items) =>
      items.some((item) => sameLine(item, productId, size))
        ? items.map((item) =>
            sameLine(item, productId, size)
              ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
              : item
          )
        : [...items, { productId, size, quantity: 1 }]
    );
    return "added" as const;
  },
  setQuantity(productId: string, size: string, quantity: number) {
    writeCart((items) =>
      quantity <= 0
        ? items.filter((item) => !sameLine(item, productId, size))
        : items.map((item) =>
            sameLine(item, productId, size)
              ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
              : item
          )
    );
  },
  removeItem(productId: string, size: string) {
    writeCart((items) =>
      items.filter((item) => !sameLine(item, productId, size))
    );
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
      (sum, item) =>
        sum + (getProduct(item.productId)?.price ?? 0) * item.quantity,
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
