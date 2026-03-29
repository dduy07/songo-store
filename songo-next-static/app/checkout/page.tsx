"use client";

import { useState } from "react";
import { useApp } from "@/components/providers";
import { products } from "@/lib/data";
import { formatPrice, getProductById, getVariant } from "@/lib/utils";

export default function CheckoutPage() {
  const { cart, locale, clearCart } = useApp();
  const [placed, setPlaced] = useState(false);

  const total = cart.reduce((sum, item) => {
    const product = getProductById(products, item.productId);
    if (!product) return sum;
    return sum + getVariant(product, item.variantId).price * item.quantity;
  }, 0);

  if (placed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="section-title !text-3xl">Order confirmed</h1>
        <p className="mt-4 text-black/70">Đây là bản tĩnh nên đơn hàng chỉ mô phỏng. Cảm ơn bạn đã trải nghiệm SONGO.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <form className="grid gap-4 rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
          <input className="rounded-full border px-4 py-3" placeholder="Họ và tên" />
          <input className="rounded-full border px-4 py-3" placeholder="Email" />
          <input className="rounded-full border px-4 py-3" placeholder="Số điện thoại" />
          <input className="rounded-full border px-4 py-3" placeholder="Địa chỉ" />
          <select className="rounded-full border px-4 py-3">
            <option>COD</option>
            <option>Chuyển khoản</option>
            <option>Thẻ (mock)</option>
          </select>
          <button type="button" onClick={() => { clearCart(); setPlaced(true); }} className="rounded-full bg-black px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white">
            Đặt hàng
          </button>
        </form>
        <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold uppercase tracking-[0.12em]">Order summary</h2>
          <div className="mt-4 space-y-3 text-sm">
            {cart.map((item) => {
              const product = getProductById(products, item.productId);
              if (!product) return null;
              const variant = getVariant(product, item.variantId);
              return <div key={item.variantId} className="flex items-center justify-between"><span>{product.title} × {item.quantity}</span><span>{formatPrice(variant.price * item.quantity, locale)}</span></div>;
            })}
          </div>
          <div className="mt-4 border-t pt-4 font-semibold">{formatPrice(total, locale)}</div>
        </div>
      </div>
    </div>
  );
}
