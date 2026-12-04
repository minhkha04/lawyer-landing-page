# Kiến trúc hiện tại

- `src/app/page.tsx`: trang chủ.
- `src/app/gioi-thieu/page.tsx`: cách tiếp cận và giá trị làm việc.
- `src/app/linh-vuc/page.tsx`: danh mục lĩnh vực và hình thức dịch vụ minh họa.
- `src/app/quy-trinh/page.tsx`: quy trình và câu hỏi thường gặp.
- `src/app/lien-he/page.tsx`: kênh liên hệ nếu đã cấu hình; nếu thiếu thì hiển thị trạng thái chờ cập nhật.
- `src/app/layout.tsx`: metadata, thanh demo, header, footer.
- `src/app/globals.css`: màu semantic token, kiểu chữ, bố cục responsive, trạng thái tương tác.
- `src/content/site.ts`: dữ liệu typed dùng chung và điều kiện `published`.
- `src/components/`: các phần giao diện dùng lại.
- `public/images/`: ảnh minh họa WebP lưu tại repo; nguồn ghi ở chân trang.

Ứng dụng xuất tĩnh với trailing slash, không API, form, CMS, database hay authentication. Demo dùng `noindex`; sitemap chỉ liệt kê năm route khi nội dung và domain đã được xác nhận. Các thông tin tùy chọn thiếu dữ liệu sẽ không hiển thị. Đối với bản xuất bản, cần rà lại yêu cầu nội dung ban đầu vì `docs/REQUIREMENTS.md` được viết cho trang luật sư cá nhân.
