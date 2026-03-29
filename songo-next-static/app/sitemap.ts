import type { MetadataRoute } from "next";
import { products } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  const staticRoutes = ["", "/shop", "/cart", "/checkout", "/wishlist", "/compare", "/stores", "/about", "/contact", "/policies", "/admin"]
    .map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
  const productRoutes = products.map((product) => ({ url: `${base}/product/${product.slug}`, lastModified: new Date() }));
  return [...staticRoutes, ...productRoutes];
}
