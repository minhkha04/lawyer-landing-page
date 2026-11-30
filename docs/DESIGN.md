# Design system — APPROVED
Premium & Professional / Personal Lawyer Branding. Ưu tiên chân dung thật, khoảng trắng, bố cục editorial.
## Typography
- Heading: Playfair Display, 400–700, H1 64px desktop / 38px mobile, H2 44/30, H3 26/22.
- Body: Be Vietnam Pro, 400/500/600/700, 16px desktop / 15px mobile; navigation 14px.
- next/font/google, latin + vietnamese, display swap. Build cần kết nối tải font; runtime self-host.
## Color
Toàn bộ token màu và font được quản lý tại src/app/globals.css, Tailwind CSS v4 @theme inline. Không hardcode màu trong component.
- Primary Navy #132337
- Accent Gold #C6A76E
- Ivory #F8F5ED
- White #FFFFFF
- Text #333333
- Các token phụ cho border, muted, focus và gold-dark đảm bảo dễ đọc trên nền sáng. Gold chỉ dùng làm điểm nhấn; chữ trên nền gold dùng navy.
## Layout
Header sticky → Hero → Trust (nếu có dữ liệu) → About → Practice areas → Services → Why choose → Career (nếu có) → Cases (optional) → Process → Testimonials (optional) → Credentials (nếu có) → Insights (optional) → FAQ → Contact → Footer.
Mobile một cột, desktop editorial grid; không dùng stock giả danh luật sư. Animation CSS nhẹ, hỗ trợ reduced motion.
## Status
Đã chốt font, màu, stack. Nội dung demo phải được gắn nhãn và noindex cho tới khi được duyệt.
