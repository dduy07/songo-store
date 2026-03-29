"use client";

import { products } from "@/lib/data";
import { useApp } from "@/components/providers";
import { formatPrice } from "@/lib/utils";

export default function ComparePage() {
  const { compare, locale } = useApp();
  const items = products.filter((product) => compare.includes(product.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Compare</h1>
      {items.length === 0 ? <p className="mt-6">Chưa có sản phẩm để so sánh.</p> : (
        <div className="mt-8 overflow-x-auto rounded-[28px] border border-black/10 bg-white shadow-soft">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b bg-stone">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Collection</th>
                <th className="p-4">Price</th>
                <th className="p-4">Fit</th>
              </tr>
            </thead>
            <tbody>
              {items.map((product) => (
                <tr key={product.id} className="border-b last:border-b-0">
                  <td className="p-4">{product.title}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">{product.collection}</td>
                  <td className="p-4">{formatPrice(product.variants[0].price, locale)}</td>
                  <td className="p-4">{product.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
