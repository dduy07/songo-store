"use client";

import Link from "next/link";
import { products } from "@/lib/data";
import { useApp } from "@/components/providers";
import { formatPrice, getProductById, getVariant } from "@/lib/utils";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, locale } = useApp();

  const total = cart.reduce((sum, item) => {
    const product = getProductById(products, item.productId);
    if (!product) return sum;
    return sum + getVariant(product, item.variantId).price * item.quantity;
  }, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-black/20 p-8 text-black/70">Giỏ hàng đang trống. <Link href="/shop" className="underline">Đi mua sắm</Link></div>
          ) : cart.map((item) => {
            const product = getProductById(products, item.productId);
            if (!product) return null;
            const variant = getVariant(product, item.variantId);
            return (
              <div key={item.variantId} className="grid gap-4 rounded-[28px] border border-black/10 bg-white p-5 shadow-soft sm:grid-cols-[160px_1fr]">
                <img src={product.images[0]} alt={product.title} className="aspect-[4/5] w-full rounded-[20px] object-cover" />
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-semibold">{product.title}</h2>
                        <p className="text-sm text-black/60">{variant.size} / {variant.color}</p>
                      </div>
                      <div>{formatPrice(variant.price, locale)}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button onClick={() => updateQty(item.variantId, item.quantity - 1)} className="rounded-full border px-3 py-1">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQty(item.variantId, item.quantity + 1)} className="rounded-full border px-3 py-1">+</button>
                    <button onClick={() => removeFromCart(item.variantId)} className="ml-auto text-sm underline">Xoá</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="h-fit rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold uppercase tracking-[0.12em]">Summary</h2>
          <div className="mt-6 flex items-center justify-between text-sm"><span>Tạm tính</span><span>{formatPrice(total, locale)}</span></div>
          <div className="mt-2 flex items-center justify-between text-sm"><span>Phí ship</span><span>{total > 800000 ? "Free" : formatPrice(30000, locale)}</span></div>
          <div className="mt-4 border-t pt-4 text-lg font-semibold">{formatPrice(total > 800000 ? total : total + 30000, locale)}</div>
          <Link href="/checkout" className="mt-6 block rounded-full bg-black px-5 py-3 text-center text-sm font-medium uppercase tracking-[0.14em] text-white">Checkout</Link>
        </div>
      </div>
    </div>
  );
}
