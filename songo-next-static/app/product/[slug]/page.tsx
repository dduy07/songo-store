"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import { products } from "@/lib/data";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetail({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  const { locale, addToCart, toggleWishlist, wishlist, toggleCompare, compare } = useApp();
  const [image, setImage] = useState(0);
  const [variantId, setVariantId] = useState(product?.variants[0].id ?? "");

  if (!product) return notFound();

  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];
  const related = products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-soft">
            <Image src={product.images[image]} alt={product.title} fill className="object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.images.map((item, index) => (
              <button key={item} onClick={() => setImage(index)} className={`relative aspect-[4/5] overflow-hidden rounded-[18px] border ${image === index ? "border-black" : "border-black/10"}`}>
                <Image src={item} alt={`${product.title} ${index + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft lg:p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-black/55">{product.collection}</p>
          <h1 className="mt-2 text-3xl font-black uppercase tracking-[0.12em]">{product.title}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold">{formatPrice(variant.price, locale)}</span>
            {variant.compareAtPrice ? <span className="text-black/40 line-through">{formatPrice(variant.compareAtPrice, locale)}</span> : null}
          </div>
          <p className="mt-5 text-black/70">{product.shortDescription}</p>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em]">Select size</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((item) => (
                <button
                  key={item.id}
                  disabled={item.stock === 0}
                  onClick={() => setVariantId(item.id)}
                  className={`rounded-full border px-4 py-2 text-sm ${variantId === item.id ? "border-black bg-black text-white" : "border-black/15"} ${item.stock === 0 ? "cursor-not-allowed opacity-40" : ""}`}
                >
                  {item.size} / {item.color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => addToCart({ productId: product.id, variantId: variant.id, quantity: 1 })}
              className="rounded-full bg-black px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white"
            >
              {locale === "vi" ? "Thêm vào giỏ" : "Add to cart"}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium uppercase tracking-[0.14em]"
            >
              {wishlist.includes(product.id) ? "Đã yêu thích" : "Yêu thích"}
            </button>
            <button
              onClick={() => toggleCompare(product.id)}
              className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] sm:col-span-2"
            >
              {compare.includes(product.id) ? "Đã thêm so sánh" : "Thêm so sánh"}
            </button>
          </div>

          <div className="mt-8 space-y-4 border-t pt-6 text-sm leading-7 text-black/75">
            <div><strong>Material:</strong> {product.material}</div>
            <div><strong>Fit:</strong> {product.fit}</div>
            <div><strong>Care:</strong> {product.care}</div>
            <div><strong>Description:</strong> {product.description}</div>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="section-title !text-2xl md:!text-4xl">Related products</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  );
}
