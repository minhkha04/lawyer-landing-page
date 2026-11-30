# Lawyer Landing Page
Landing page giới thiệu luật sư cá nhân, tiếng Việt, responsive, không backend hoặc database.
## Stack
Next.js App Router, TypeScript, Tailwind CSS v4, static export, Docker/Nginx.
Font Playfair Display + Be Vietnam Pro; Navy & Gold. Màu global ở src/app/globals.css.
## Chạy local
Yêu cầu Node.js 22 LTS và npm. Build cần internet để next/font tải font.
```bash
npm install
npm run dev
```
Mở http://localhost:3000.
```bash
npm run typecheck
npm run build
npm run preview
```
Static output: out/. Docker: docker build -t lawyer-landing-page . && docker run --rm -p 8080:80 lawyer-landing-page
## Thay nội dung
src/content/site.ts: dữ liệu tập trung. Đặt ảnh chân dung thật vào public/ rồi khai báo đường dẫn; kiểm tra quyền sử dụng ảnh. Không có số điện thoại, email, Zalo giả. Demo được noindex; chỉ đặt isPublished=true khi toàn bộ nội dung được duyệt, domain và liên hệ thật đã xác thực. Các section optional tự ẩn nếu không có dữ liệu.
## Tài liệu
- [Yêu cầu](docs/REQUIREMENTS.md)
- [Nội dung](docs/CONTENT.md)
- [Thiết kế](docs/DESIGN.md)
- [Tham khảo](docs/REFERENCES.md)
- [Wireframe](docs/WIREFRAME.md)
- [Kiến trúc](docs/ARCHITECTURE.md)
- [Quy tắc AI coding](AGENTS.md)
## Trạng thái
Bản triển khai demo; cần thay thông tin thật, cài dependencies, build và kiểm tra responsive/SEO trước production.
