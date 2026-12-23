"use client";

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  ReactNode,
} from "react";

export type CartItem = { slug: string; size: string; quantity: number };

type CartContextType = {
  items: CartItem[];
  addItem: (slug: string, size: string) => void;
  removeItem: (slug: string, size: string) => void;
  updateQuantity: (slug: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "artbyt_cart";
const CART_VERSION = "3";
const EMPTY_CART: CartItem[] = [];

// Module-level external store backed by localStorage.
// cachedItems keeps getSnapshot() returning a stable reference between renders.
let cachedItems: CartItem[] | null = null;
const listeners = new Set<() => void>();

function loadCart(): CartItem[] {
  if (cachedItems !== null) return cachedItems;
  try {
    const version = localStorage.getItem(STORAGE_KEY + "_v");
    if (version !== CART_VERSION) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(STORAGE_KEY + "_v", CART_VERSION);
      return (cachedItems = EMPTY_CART);
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    return (cachedItems = stored ? JSON.parse(stored) : EMPTY_CART);
  } catch {
    // Ignore malformed data
    return (cachedItems = EMPTY_CART);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CartItem[] {
  return loadCart();
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCart(next: CartItem[]) {
  cachedItems = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore write failures
  }
  listeners.forEach((listener) => listener());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = useCallback((slug: string, size: string) => {
    const prev = loadCart();
    const existing = prev.find((i) => i.slug === slug && i.size === size);
    if (existing) {
      writeCart(
        prev.map((i) =>
          i.slug === slug && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        ),
      );
    } else {
      writeCart([...prev, { slug, size, quantity: 1 }]);
    }
  }, []);

  const removeItem = useCallback((slug: string, size: string) => {
    writeCart(loadCart().filter((i) => !(i.slug === slug && i.size === size)));
  }, []);

  const updateQuantity = useCallback(
    (slug: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(slug, size);
        return;
      }
      writeCart(
        loadCart().map((i) =>
          i.slug === slug && i.size === size ? { ...i, quantity } : i,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => {
    writeCart(EMPTY_CART);
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}