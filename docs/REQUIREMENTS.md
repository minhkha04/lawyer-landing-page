# Yêu cầu MVP

## Mục tiêu và phạm vi
Website giới thiệu công ty luật với các route trang chủ, giới thiệu, lĩnh vực, quy trình và liên hệ; khách truy cập hiểu phạm vi hỗ trợ, cách làm việc và kênh liên hệ chính thức. Không làm CMS, blog riêng, đăng nhập, database, backend, hệ thống đặt lịch tự động hay quản lý khách hàng trong MVP. CTA gọi điện, Zalo, email trực tiếp chỉ hiển thị khi có dữ liệu đã xác nhận; không dùng form gửi dữ liệu nếu chưa có cơ chế xử lý được duyệt.

## Functional requirements
| ID | Section | Nội dung | Ưu tiên |
|---|---|---|---|
| FR-01 | Header | Logo/tên, điều hướng giữa các route, CTA, menu mobile | Must |
| FR-02 | Hero | Định vị công ty, ảnh minh họa có quyền sử dụng hoặc ảnh thật, CTA | Must |
| FR-03 | Trust bar | Đoàn luật sư, chứng chỉ, số liệu đã xác minh | Should |
| FR-04 | About | Giới thiệu công ty, cách tiếp cận; nhân sự chỉ khi có dữ liệu thật | Must |
| FR-05 | Practice areas | 3–6 lĩnh vực thực tế | Must |
| FR-06 | Services | Phạm vi dịch vụ, đối tượng hỗ trợ | Must |
| FR-07 | Why choose | Giá trị, bảo mật, minh bạch chi phí | Should |
| FR-08 | Career | Timeline công tác, học vấn | Should |
| FR-09 | Cases | Vụ việc được phép công bố, ẩn nếu thiếu | Optional |
| FR-10 | Process | Tiếp nhận, đánh giá, thỏa thuận, thực hiện, bàn giao | Should |
| FR-11 | Testimonials | Phản hồi thật có đồng ý, ẩn nếu thiếu | Optional |
| FR-12 | Credentials | Bằng cấp/chứng nhận đã xác minh | Should |
| FR-13 | Insights | Trích dẫn hoặc link bài viết thật nếu có; không xây blog | Optional |
| FR-14 | FAQ | Chi phí, hình thức tư vấn, hồ sơ, bảo mật | Should |
| FR-15 | Contact | Hotline, Zalo, email, giờ làm việc, địa chỉ nếu có | Must |
| FR-16 | Footer | Danh tính, liên hệ, thông tin bảo mật, miễn trừ | Must |

## Non-functional requirements
- Responsive từ 320px; không tràn ngang, menu mobile và liên kết route hoạt động.
- Semantic HTML, một H1, thứ tự heading hợp lý, keyboard navigation, focus visible, alt text, độ tương phản WCAG AA mục tiêu.
- Metadata, Open Graph, canonical, robots, sitemap, structured data đúng thông tin thật; domain chờ xác nhận. Không tạo structured data cho tổ chức chưa xác thực.
- Tối ưu ảnh WebP/AVIF, lazy load ngoài hero, tránh layout shift; mục tiêu Lighthouse mobile >=90 khi đo trong điều kiện phù hợp.
- Không thu thập hồ sơ vụ việc hoặc dữ liệu nhạy cảm; không cam kết thắng kiện, không bịa thành tích/đánh giá.
- Tôn trọng prefers-reduced-motion, không animation cản trở đọc.

## Kỹ thuật đã chốt
Next.js App Router + TypeScript + Tailwind CSS v4; static export; nội dung local typed data; không backend/database/CMS. Docker multi-stage + Nginx. Font tải tại repo qua next/font/local. CSS animation và inline SVG thay cho thư viện UI/animation/icon nặng nếu không cần. Màu semantic tokens ở globals.css. Metadata/robots/sitemap theo domain và trạng thái nội dung; demo noindex, không publish thông tin chưa duyệt.

## Acceptance criteria
- Các section bắt buộc có nội dung được duyệt; section tùy chọn thiếu dữ liệu phải ẩn.
- CTA hoạt động với số điện thoại/email/Zalo thật đã kiểm tra.
- Kiểm tra desktop/mobile, keyboard, link, metadata; build thành công; không lỗi console nghiêm trọng.
- Không publish placeholder, ảnh stock giả danh luật sư/văn phòng, số liệu không xác thực.
