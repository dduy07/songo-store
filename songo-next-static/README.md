# SONGO Next Static

Bản Next.js tĩnh, không cần server, database hay env. Toàn bộ dữ liệu là mock data, lưu tương tác bằng localStorage.

## Chạy local
```bash
npm install
npm run dev
```

## Build static để up Netlify
```bash
npm install
npm run build
```

Sau khi build, thư mục `out/` sẽ được tạo. Upload thư mục `out` lên Netlify hoặc import repo và cấu hình:
- Build command: `npm run build`
- Publish directory: `out`

## Tính năng
- Trang chủ editorial
- Shop / collection / product detail
- Cart / checkout
- Wishlist / compare
- Account giả lập
- Admin mock
- Song ngữ VI / EN
- Search, filter, sort, quick add
- SEO metadata cơ bản
