import { CartItem, Product } from "@/lib/types";

export const formatPrice = (value: number, locale = "vi") =>
  new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(value);

export const getProductById = (products: Product[], id: string) =>
  products.find((p) => p.id === id);

export const getVariant = (product: Product, variantId: string) =>
  product.variants.find((variant) => variant.id === variantId) ?? product.variants[0];

export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);
