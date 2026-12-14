"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { getProductById } from "@/lib/products";

export type CartItem = {
  productId: number;
  quantity: number;
};

const CART_STORAGE_KEY = "frontend-assessment-cart";
const EMPTY_CART: CartItem[] = [];

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (productId: number, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

let cartSnapshot: CartItem[] | null = null;
const cartListeners = new Set<() => void>();

function isStoredCartItem(value: unknown): value is CartItem {
  if (
    typeof value !== "object" ||
    value === null ||
    !("productId" in value) ||
    !("quantity" in value) ||
    typeof value.productId !== "number" ||
    typeof value.quantity !== "number"
  ) {
    return false;
  }

  return (
    Number.isSafeInteger(value.productId) &&
    Number.isSafeInteger(value.quantity) &&
    value.quantity >= 1 &&
    value.quantity <= 99 &&
    getProductById(String(value.productId)) !== undefined
  );
}

function parseStoredCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) {
    console.error("Saved cart data is invalid: expected an array.");
    return [];
  }

  const quantities = new Map<number, number>();
  let invalidItemCount = 0;

  for (const item of value) {
    if (!isStoredCartItem(item)) {
      invalidItemCount += 1;
      continue;
    }

    quantities.set(
      item.productId,
      Math.min(99, (quantities.get(item.productId) ?? 0) + item.quantity),
    );
  }

  if (invalidItemCount > 0) {
    console.warn(`Ignored ${invalidItemCount} invalid item(s) in saved cart data.`);
  }

  return [...quantities].map(([productId, quantity]) => ({ productId, quantity }));
}

function readStoredCart(): CartItem[] {
  let savedCart: string | null;

  try {
    savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to read the saved cart from localStorage.", error);
    return EMPTY_CART;
  }

  if (savedCart === null) {
    return EMPTY_CART;
  }

  let parsedCart: unknown;

  try {
    parsedCart = JSON.parse(savedCart);
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }

    console.error("Saved cart data is not valid JSON.", error);
    return EMPTY_CART;
  }

  return parseStoredCart(parsedCart);
}

function getCartSnapshot(): CartItem[] {
  if (cartSnapshot === null) {
    cartSnapshot = readStoredCart();
  }

  return cartSnapshot;
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(listener: () => void): () => void {
  cartListeners.add(listener);
  return () => cartListeners.delete(listener);
}

function updateCartItems(update: (currentItems: CartItem[]) => CartItem[]) {
  const nextItems = update(getCartSnapshot());
  cartSnapshot = nextItems;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
  } catch (error) {
    console.error("Unable to save the cart to localStorage.", error);
  }

  for (const listener of cartListeners) {
    listener();
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  const addItem = useCallback((productId: number, quantity = 1) => {
    const amount = Math.max(1, Math.min(99, Math.floor(quantity)));

    updateCartItems((currentItems) => {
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

    updateCartItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: nextQuantity }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    updateCartItems((currentItems) =>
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
