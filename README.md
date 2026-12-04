# Trang giới thiệu công ty luật (bản demo)

Website tiếng Việt, responsive, gồm trang chủ và các route `/gioi-thieu/`, `/linh-vuc/`, `/quy-trinh/`, `/lien-he/`. Xây dựng bằng Next.js App Router, TypeScript, Tailwind CSS v4; xuất tĩnh, không có backend, biểu mẫu hay cơ sở dữ liệu.

## Chạy local

Yêu cầu Node.js 22 và npm. Font đã được lưu trong repo nên build không cần tải font từ dịch vụ ngoài.

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

File tĩnh nằm trong `out/`. Docker phục vụ file qua Nginx theo cấu hình có sẵn. MonteCarlo, Yeseva One và Roboto nằm trong `src/assets/fonts/` ở định dạng WOFF2 cùng file giấy phép OFL và được dùng qua `next/font/local`.

Nguồn font: [MonteCarlo](https://vietfont.vn/cua-hang/montecarlo/), [Yeseva One](https://vietfont.vn/cua-hang/yeseva-one/), [Roboto](https://vietfont.vn/cua-hang/roboto/). Nút liên hệ cố định mở hai biểu tượng Facebook và Zalo dạng mock; chúng không có liên kết cho tới khi nhận được URL chính thức.

## Nội dung và xuất bản

Chỉnh thông tin tập trung tại `src/content/site.ts`. Trang hiện dùng nội dung định hướng, không có danh tính, hồ sơ năng lực hay kênh liên hệ đã xác thực. Thanh nhãn demo và `noindex` luôn hiện khi `published` là `false`; sitemap để trống. Không dùng ảnh stock để đại diện cho nhân sự hoặc văn phòng thực tế. Ba ảnh trong `public/images/` chỉ minh họa chủ đề kiến trúc và thư viện, có nguồn ở chân trang.

Trước khi bật `isPublished`, cần xác nhận tên công ty, phạm vi hành nghề, nội dung từng trang, liên hệ thật, Facebook/Zalo và domain. Hai biểu tượng Facebook/Zalo trong nút liên hệ hiện là bản mock không có đường dẫn. Thêm chân dung/ảnh văn phòng thật nếu có quyền sử dụng. Kiểm tra lại mọi CTA, metadata, sitemap, structured data nếu có dữ liệu đủ xác thực, và rà duyệt pháp lý trước khi xuất bản.

## Tài liệu

- [Yêu cầu MVP ban đầu](docs/REQUIREMENTS.md) — mô tả bản luật sư cá nhân trước khi chuyển sang công ty luật.
- [Thiết kế](docs/DESIGN.md)
- [Checklist nội dung](docs/CONTENT.md)
- [Kiến trúc hiện tại](docs/ARCHITECTURE.md)
- [Quy tắc phát triển](AGENTS.md)
