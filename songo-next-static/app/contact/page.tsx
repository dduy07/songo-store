export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Contact</h1>
      <div className="mt-8 grid gap-4 rounded-[28px] border border-black/10 bg-white p-6 shadow-soft">
        <input className="rounded-full border px-4 py-3" placeholder="Tên của bạn" />
        <input className="rounded-full border px-4 py-3" placeholder="Email" />
        <textarea className="min-h-40 rounded-[24px] border px-4 py-3" placeholder="Nội dung" />
        <button className="rounded-full bg-black px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white">Gửi liên hệ</button>
      </div>
    </div>
  );
}
