# Rà soát SEO bản demo — 03/12/2026

Áp dụng checklist của skill `seo`, `seo-technical` và `seo-images` cho bản static export local. Đây là kiểm tra trước xuất bản, không phải đánh giá thứ hạng hoặc Lighthouse của website đang hoạt động.

## Đã kiểm tra

| Hạng mục | Kết quả |
|---|---|
| URL | 5 route tĩnh: `/`, `/gioi-thieu/`, `/linh-vuc/`, `/quy-trinh/`, `/lien-he/` |
| On-page | Mỗi route có một H1, title và meta description riêng; điều hướng liên kết đến các trang chính |
| Indexability | Demo có `noindex, nofollow`; `sitemap.xml` rỗng; không có canonical giả khi thiếu domain |
| Ảnh | 3 ảnh minh họa WebP lưu tại repo, có alt mô tả, kích thước khung ổn định; ảnh hero được ưu tiên tải |
| Mobile | Kiểm tra 320px, 390px, 768px; không tràn ngang sau khi chỉnh menu 320px |
| Tính xác thực | Không tạo schema `LegalService`/`Organization`, đánh giá, số liệu hoặc hồ sơ luật sư khi chưa có dữ liệu xác thực |

## Cần làm trước khi mở index

1. Xác minh tên pháp lý, nhân sự, tổ chức hành nghề, phạm vi dịch vụ, địa chỉ, giờ làm và kênh liên hệ. Thay nội dung minh họa trong `src/content/site.ts` bằng nội dung được duyệt.
2. Xác nhận domain HTTPS và cấu hình `isPublished`. Kiểm tra lại canonical, Open Graph, sitemap năm route và robots trên URL thật.
3. Chỉ thêm structured data cho công ty/dịch vụ khi các trường danh tính và địa chỉ có nguồn xác thực. Không khai báo review hoặc thành tích chưa được duyệt.
4. Đo Lighthouse và Core Web Vitals trên môi trường triển khai thật, đặc biệt LCP của ảnh hero và INP của menu mobile.

Chưa có domain hoặc dữ liệu Search Console nên không thể kiểm tra index thực tế, backlink, local SEO/Google Business Profile hay điểm Lighthouse production. Trạng thái `noindex` hiện tại là đúng chủ đích cho bản demo.
