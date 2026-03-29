"use client";

import { useState } from "react";
import { useApp } from "@/components/providers";

export default function AccountPage() {
  const { user, login, logout } = useApp();
  const [name, setName] = useState("SONGO User");
  const [email, setEmail] = useState("user@songo.local");

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Account</h1>
      <div className="mt-8 rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
        {user ? (
          <div className="space-y-4">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p className="text-black/60">Đây là tài khoản mock lưu ở localStorage, không cần server.</p>
            <button onClick={logout} className="rounded-full bg-black px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white">Đăng xuất</button>
          </div>
        ) : (
          <div className="grid gap-4">
            <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-full border px-4 py-3" placeholder="Tên" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-full border px-4 py-3" placeholder="Email" />
            <button onClick={() => login(name, email)} className="rounded-full bg-black px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white">Đăng nhập giả lập</button>
          </div>
        )}
      </div>
    </div>
  );
}
