"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

export type CartItem = {
  productId: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (productId: number, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((productId: number, quantity = 1) => {
    const amount = Math.max(1, Math.min(99, Math.floor(quantity)));

    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.productId === productId);

      if (existing) {
        return currentItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(99, item.quantity + amount) }
            : item,
        );
      }

      return [...currentItems, { productId, quantity: amount }];
    });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const nextQuantity = Math.max(1, Math.min(99, Math.floor(quantity)));

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: nextQuantity }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    );
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(
    () => ({ items, itemCount, addItem, updateQuantity, removeItem }),
    [items, itemCount, addItem, updateQuantity, removeItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return cart;
}
