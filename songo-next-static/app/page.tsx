import Link from "next/link";
import Image from "next/image";
import { products, collections } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  const featured = products.slice(0, 8);
  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-black/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-black/60">Editorial / Streetwear / SONGO</p>
            <h1 className="section-title max-w-xl">Silent form. Strong presence.</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-black/70">
              SONGO là bản dựng e-commerce theo phong cách fashion studio: tối giản, premium, nhấn mạnh phom dáng, nhịp điệu hình ảnh và trải nghiệm mua hàng hiện đại.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="/shop" className="rounded-full bg-black px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white">Mua ngay</Link>
              <Link href="/about" className="rounded-full border border-black/15 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em]">Về thương hiệu</Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-soft">
            <Image src={products[0].images[0]} alt="SONGO campaign" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-black/55">New arrival</p>
            <h2 className="section-title mt-2 !text-2xl md:!text-4xl">Featured products</h2>
          </div>
          <Link href="/shop" className="text-sm uppercase tracking-[0.14em]">Xem tất cả</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {collections.map((item, index) => (
            <Link key={item} href="/shop" className="group relative overflow-hidden rounded-[28px] border border-black/10 bg-black text-white shadow-soft">
              <div className="absolute inset-0 opacity-50">
                <Image src={products[index + 2].images[0]} alt={item} fill className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="relative p-8">
                <p className="text-xs uppercase tracking-[0.25em] text-white/60">Collection</p>
                <h3 className="mt-20 text-3xl font-black uppercase tracking-[0.18em]">{item}</h3>
                <span className="mt-4 inline-block rounded-full border border-white/25 px-4 py-2 text-xs uppercase tracking-[0.18em]">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
