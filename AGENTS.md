# Development rules
- Đọc docs/REQUIREMENTS.md, DESIGN.md, CONTENT.md trước khi sửa.
- Next.js App Router, TypeScript strict, Tailwind CSS v4; static export.
- Tất cả màu semantic token tại src/app/globals.css; không hardcode màu trong JSX.
- Nội dung quản lý tại src/content/site.ts, không bịa tên, thành tích, review, số liệu hay liên hệ.
- Giữ demo noindex; không publish khi nội dung chưa duyệt. Section optional thiếu dữ liệu phải ẩn.
- Ưu tiên Server Components, semantic HTML, keyboard accessibility, mobile-first, reduced motion.
- Chạy npm run typecheck và npm run build, kiểm tra mobile/desktop trước khi báo hoàn thành.
- Không tự deploy, không thêm backend, CMS, database hoặc secrets.
