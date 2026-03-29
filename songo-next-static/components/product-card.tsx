"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Scale } from "lucide-react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useApp } from "@/components/providers";

export function ProductCard({ product }: { product: Product }) {
  const { locale, wishlist, compare, toggleWishlist, toggleCompare, addToCart } = useApp();
  const first = product.variants[0];
  const soldOut = product.variants.every((variant) => variant.stock === 0);

  return (
    <div className="group overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.slug}`}>
          <Image src={product.images[0]} alt={product.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <div className="absolute left-3 top-3 flex gap-2">
          {product.isNew && <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium uppercase">New</span>}
          {soldOut && <span className="rounded-full bg-black px-3 py-1 text-[11px] font-medium uppercase text-white">Sold out</span>}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button onClick={() => toggleWishlist(product.id)} className="rounded-full bg-white p-2">
            <Heart size={16} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
          </button>
          <button onClick={() => toggleCompare(product.id)} className="rounded-full bg-white p-2">
            <Scale size={16} className={compare.includes(product.id) ? "text-accent" : ""} />
          </button>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/product/${product.slug}`} className="font-semibold">{product.title}</Link>
            <p className="text-sm text-black/60">{product.category} · {product.collection}</p>
          </div>
          <div className="text-right text-sm">
            <div>{formatPrice(first.price, locale)}</div>
            {first.compareAtPrice ? <div className="text-black/40 line-through">{formatPrice(first.compareAtPrice, locale)}</div> : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.variants.slice(0, 4).map((variant) => (
            <span key={variant.id} className={`rounded-full border px-2.5 py-1 text-xs ${variant.stock === 0 ? "opacity-40" : ""}`}>{variant.size}</span>
          ))}
        </div>
        <button
          onClick={() => addToCart({ productId: product.id, variantId: first.id, quantity: 1 })}
          className="w-full rounded-full bg-black px-4 py-3 text-sm font-medium text-white"
        >
          {locale === "vi" ? "Thêm vào giỏ" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
