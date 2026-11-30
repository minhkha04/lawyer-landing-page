# Yêu cầu MVP

## Mục tiêu và phạm vi
Landing page một trang giới thiệu luật sư cá nhân; khách truy cập hiểu người hành nghề, chuyên môn, uy tín và cách liên hệ. Không làm CMS, blog riêng, đăng nhập, database, backend, hệ thống đặt lịch tự động hay quản lý khách hàng trong MVP. CTA gọi điện, Zalo, email trực tiếp; không dùng form gửi dữ liệu nếu chưa có cơ chế xử lý được duyệt.

## Functional requirements
| ID | Section | Nội dung | Ưu tiên |
|---|---|---|---|
| FR-01 | Header | Logo/tên, anchor navigation, CTA, menu mobile | Must |
| FR-02 | Hero | Chân dung, tên, chức danh, định vị, CTA | Must |
| FR-03 | Trust bar | Đoàn luật sư, chứng chỉ, số liệu đã xác minh | Should |
| FR-04 | About | Tiểu sử, triết lý, tổ chức hành nghề | Must |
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
- Responsive từ 320px; không tràn ngang, menu mobile và anchor hoạt động.
- Semantic HTML, một H1, thứ tự heading hợp lý, keyboard navigation, focus visible, alt text, độ tương phản WCAG AA mục tiêu.
- Metadata, Open Graph, canonical, robots, sitemap, structured data đúng thông tin thật; domain chờ xác nhận.
- Tối ưu ảnh WebP/AVIF, lazy load ngoài hero, tránh layout shift; mục tiêu Lighthouse mobile >=90 khi đo trong điều kiện phù hợp.
- Không thu thập hồ sơ vụ việc hoặc dữ liệu nhạy cảm; không cam kết thắng kiện, không bịa thành tích/đánh giá.
- Tôn trọng prefers-reduced-motion, không animation cản trở đọc.

## Kỹ thuật đã chốt
Next.js App Router + TypeScript + Tailwind CSS v4; static export; nội dung local typed data; không backend/database/CMS. Docker multi-stage + Nginx. Font next/font/google. CSS animation và inline SVG thay cho thư viện UI/animation/icon nặng nếu không cần. Màu semantic tokens ở globals.css. Metadata/robots/sitemap theo domain và trạng thái nội dung; demo noindex, không publish thông tin chưa duyệt.

## Acceptance criteria
- Các section bắt buộc có nội dung được duyệt; section tùy chọn thiếu dữ liệu phải ẩn.
- CTA hoạt động với số điện thoại/email/Zalo thật đã kiểm tra.
- Kiểm tra desktop/mobile, keyboard, link, metadata; build thành công; không lỗi console nghiêm trọng.
- Không publish placeholder, ảnh stock giả danh luật sư, số liệu không xác thực.
