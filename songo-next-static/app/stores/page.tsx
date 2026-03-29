import { stores } from "@/lib/data";

export default function StoresPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Store locator</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {stores.map((store) => (
          <a href={store.mapUrl} target="_blank" key={store.id} className="rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
            <p className="text-xs uppercase tracking-[0.25em] text-black/55">Store</p>
            <h2 className="mt-2 text-2xl font-semibold">{store.name}</h2>
            <div className="mt-4 space-y-2 text-black/70">
              <p>{store.address}</p>
              <p>{store.hotline}</p>
              <p>{store.hours}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
