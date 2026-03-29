export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <h1 className="section-title !text-3xl md:!text-5xl">About SONGO</h1>
      <div className="mt-8 rounded-[28px] border border-black/10 bg-white p-8 shadow-soft">
        <p className="leading-8 text-black/75">
          SONGO là concept brand hướng tới streetwear tối giản, chú trọng texture, phom dáng và nhịp điệu thị giác. Bản Next.js này được thiết kế để dễ deploy trên Netlify mà không cần server, database hay biến môi trường.
        </p>
      </div>
    </div>
  );
}
