"use client";

type Props = {
  query: string;
  setQuery: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  categories: string[];
};

export function FilterBar({ query, setQuery, category, setCategory, sort, setSort, categories }: Props) {
  return (
    <div className="grid gap-4 rounded-[24px] border border-black/10 bg-white p-4 shadow-soft lg:grid-cols-4">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search product" className="rounded-full border px-4 py-3 text-sm" />
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-full border px-4 py-3 text-sm">
        <option value="">All categories</option>
        {categories.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border px-4 py-3 text-sm">
        <option value="new">Newest</option>
        <option value="price-asc">Price low-high</option>
        <option value="price-desc">Price high-low</option>
        <option value="name">Name A-Z</option>
      </select>
      <div className="rounded-full bg-stone px-4 py-3 text-sm text-black/70">Editorial streetwear / static export</div>
    </div>
  );
}
