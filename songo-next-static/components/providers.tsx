"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/lib/types";

type Locale = "vi" | "en";

type AppContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  user: { name: string; email: string } | null;
  addToCart: (item: CartItem) => void;
  updateQty: (variantId: string, quantity: number) => void;
  removeFromCart: (variantId: string) => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  clearCart: () => void;
};

const AppContext = createContext<AppContextType | null>(null);

const load = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("vi");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    setLocaleState(load("songo_locale", "vi"));
    setCart(load("songo_cart", []));
    setWishlist(load("songo_wishlist", []));
    setCompare(load("songo_compare", []));
    setUser(load("songo_user", null));
  }, []);

  useEffect(() => {
    localStorage.setItem("songo_locale", JSON.stringify(locale));
  }, [locale]);

  useEffect(() => {
    localStorage.setItem("songo_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("songo_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("songo_compare", JSON.stringify(compare));
  }, [compare]);

  useEffect(() => {
    localStorage.setItem("songo_user", JSON.stringify(user));
  }, [user]);

  const value = useMemo<AppContextType>(() => ({
    locale,
    setLocale: setLocaleState,
    cart,
    wishlist,
    compare,
    user,
    addToCart: (item) => {
      setCart((prev) => {
        const found = prev.find((p) => p.variantId === item.variantId);
        if (found) {
          return prev.map((p) =>
            p.variantId === item.variantId ? { ...p, quantity: p.quantity + item.quantity } : p
          );
        }
        return [...prev, item];
      });
    },
    updateQty: (variantId, quantity) => {
      setCart((prev) =>
        prev.map((item) => (item.variantId === variantId ? { ...item, quantity: Math.max(1, quantity) } : item))
      );
    },
    removeFromCart: (variantId) => {
      setCart((prev) => prev.filter((item) => item.variantId !== variantId));
    },
    toggleWishlist: (productId) => {
      setWishlist((prev) => prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]);
    },
    toggleCompare: (productId) => {
      setCompare((prev) => prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId].slice(0, 4));
    },
    login: (name, email) => setUser({ name, email }),
    logout: () => setUser(null),
    clearCart: () => setCart([])
  }), [locale, cart, wishlist, compare, user]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
