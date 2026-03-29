"use client";

import Link from "next/link";
import { Heart, Scale, ShoppingBag, User, Menu } from "lucide-react";
import { useApp } from "@/components/providers";
import { cartCount } from "@/lib/utils";
import { useState } from "react";

const labels = {
  vi: { shop: "Cửa hàng", stores: "Hệ thống cửa hàng", about: "Giới thiệu", account: "Tài khoản", admin: "Admin", wish: "Yêu thích", compare: "So sánh" },
  en: { shop: "Shop", stores: "Stores", about: "About", account: "Account", admin: "Admin", wish: "Wishlist", compare: "Compare" }
};

export function SiteHeader() {
  const { locale, setLocale, cart, wishlist, compare } = useApp();
  const t = labels[locale];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="text-2xl font-black tracking-[0.25em]">SONGO</Link>
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.14em] lg:flex">
          <Link href="/shop">{t.shop}</Link>
          <Link href="/stores">{t.stores}</Link>
          <Link href="/about">{t.about}</Link>
          <Link href="/admin">{t.admin}</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={() => setLocale(locale === "vi" ? "en" : "vi")} className="rounded-full border px-3 py-1 text-xs uppercase">{locale}</button>
          <Link href="/wishlist" className="relative"><Heart size={18} /><span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-[10px] text-white">{wishlist.length}</span></Link>
          <Link href="/compare" className="relative"><Scale size={18} /><span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-[10px] text-white">{compare.length}</span></Link>
          <Link href="/cart" className="relative"><ShoppingBag size={18} /><span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-[10px] text-white">{cartCount(cart)}</span></Link>
          <Link href="/account"><User size={18} /></Link>
          <button className="lg:hidden" onClick={() => setOpen((v) => !v)}><Menu size={20} /></button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.14em]">
            <Link href="/shop" onClick={() => setOpen(false)}>{t.shop}</Link>
            <Link href="/stores" onClick={() => setOpen(false)}>{t.stores}</Link>
            <Link href="/about" onClick={() => setOpen(false)}>{t.about}</Link>
            <Link href="/admin" onClick={() => setOpen(false)}>{t.admin}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
