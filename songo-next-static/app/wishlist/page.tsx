"use client";

import { products } from "@/lib/data";
import { useApp } from "@/components/providers";
import { ProductCard } from "@/components/product-card";

export default function WishlistPage() {
  const { wishlist } = useApp();
  const items = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Wishlist</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.length ? items.map((product) => <ProductCard key={product.id} product={product} />) : <p>Chưa có sản phẩm yêu thích.</p>}
      </div>
    </div>
  );
}
