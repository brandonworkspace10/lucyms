"use client";

import { useEffect } from "react";
import { useCart } from "@/components/cart/cart-provider";

export function ClearCart() {
  const { clear, ready } = useCart();
  useEffect(() => {
    if (ready) {
      clear();
    }
  }, [clear, ready]);
  return null;
}
