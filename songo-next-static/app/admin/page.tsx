import { products, stores } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Admin mock dashboard</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft"><p className="text-sm uppercase tracking-[0.2em] text-black/55">Products</p><div className="mt-3 text-4xl font-black">{products.length}</div></div>
        <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft"><p className="text-sm uppercase tracking-[0.2em] text-black/55">Collections</p><div className="mt-3 text-4xl font-black">3</div></div>
        <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft"><p className="text-sm uppercase tracking-[0.2em] text-black/55">Stores</p><div className="mt-3 text-4xl font-black">{stores.length}</div></div>
      </div>
      <div className="mt-8 overflow-x-auto rounded-[28px] border border-black/10 bg-white shadow-soft">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b bg-stone">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Collection</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.slice(0, 10).map((product) => (
              <tr key={product.id} className="border-b last:border-b-0">
                <td className="p-4">{product.title}</td>
                <td className="p-4">{product.category}</td>
                <td className="p-4">{product.collection}</td>
                <td className="p-4">{formatPrice(product.variants[0].price)}</td>
                <td className="p-4">{product.isNew ? "New" : "Core"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
