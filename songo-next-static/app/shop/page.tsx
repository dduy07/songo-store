"use client";

import { useMemo, useState } from "react";
import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { FilterBar } from "@/components/filter-bar";

export default function ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("new");

  const filtered = useMemo(() => {
    const next = products
      .filter((product) => !category || product.category === category)
      .filter((product) => product.title.toLowerCase().includes(query.toLowerCase()));

    switch (sort) {
      case "price-asc":
        return [...next].sort((a, b) => a.variants[0].price - b.variants[0].price);
      case "price-desc":
        return [...next].sort((a, b) => b.variants[0].price - a.variants[0].price);
      case "name":
        return [...next].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return next;
    }
  }, [query, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.25em] text-black/55">Catalog</p>
        <h1 className="section-title mt-2 !text-3xl md:!text-5xl">Shop all products</h1>
      </div>
      <FilterBar
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
