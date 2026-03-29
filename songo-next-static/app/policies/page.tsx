export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">Policies</h1>
      <div className="mt-8 space-y-4 rounded-[28px] border border-black/10 bg-white p-8 shadow-soft">
        <section><h2 className="font-semibold">Shipping</h2><p className="text-black/70">Miễn phí đơn trên 800.000đ, giao tiêu chuẩn 2-5 ngày làm việc.</p></section>
        <section><h2 className="font-semibold">Returns</h2><p className="text-black/70">Hỗ trợ đổi size trong 7 ngày với sản phẩm còn nguyên tag.</p></section>
        <section><h2 className="font-semibold">Privacy</h2><p className="text-black/70">Bản demo chỉ lưu dữ liệu localStorage trên trình duyệt người dùng.</p></section>
      </div>
    </div>
  );
}
