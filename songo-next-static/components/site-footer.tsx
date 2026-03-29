import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/10 bg-stone">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="text-2xl font-black tracking-[0.25em]">SONGO</div>
          <p className="mt-3 text-sm text-black/70">Streetwear studio cho thế hệ yêu cảm giác tối giản, mạnh về phom dáng và hình ảnh.</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em]">Shop</h3>
          <div className="space-y-2 text-sm">
            <Link href="/shop">All products</Link><br />
            <Link href="/wishlist">Wishlist</Link><br />
            <Link href="/compare">Compare</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em]">Information</h3>
          <div className="space-y-2 text-sm">
            <Link href="/about">About</Link><br />
            <Link href="/contact">Contact</Link><br />
            <Link href="/policies">Policies</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em]">Newsletter</h3>
          <input className="w-full rounded-full border border-black/15 bg-white px-4 py-3 text-sm" placeholder="Email address" />
          <button className="mt-3 w-full rounded-full bg-black px-4 py-3 text-sm font-medium text-white">Subscribe</button>
        </div>
      </div>
    </footer>
  );
}
