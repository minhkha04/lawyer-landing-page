# Design system — APPROVED
Premium & Professional / Law Firm Branding. Ưu tiên ảnh nhân sự/văn phòng thật khi có quyền sử dụng; bản demo dùng ảnh minh họa kiến trúc và thư viện, khoảng trắng, bố cục editorial.
## Typography
- Heading in đậm: Yeseva One. Chữ viết tay nhấn trong heading: MonteCarlo. Nội dung đoạn văn và điều hướng: Roboto.
- Ba font được tải từ VietFont, lưu cùng giấy phép OFL trong `src/assets/fonts/` và tự phục vụ qua `next/font/local`.
## Color
Toàn bộ token màu và font được quản lý tại src/app/globals.css, Tailwind CSS v4 @theme inline. Không hardcode màu trong component.
- Primary Navy #132337
- Accent Gold #C6A76E
- Ivory #F8F5ED
- White #FFFFFF
- Text #333333
- Các token phụ cho border, muted, focus và gold-dark đảm bảo dễ đọc trên nền sáng. Gold chỉ dùng làm điểm nhấn; chữ trên nền gold dùng navy.
## Layout
Header sticky → trang chủ (Hero, cách tiếp cận, lĩnh vực, quy trình, CTA) → các route Giới thiệu, Lĩnh vực, Quy trình, Liên hệ → Footer. Trust, nhân sự, vụ việc, đánh giá, chứng nhận và bài viết chỉ xuất hiện khi có dữ liệu thật được duyệt.
Mobile một cột, desktop editorial grid; không dùng stock giả danh luật sư. Animation CSS nhẹ, hỗ trợ reduced motion.
Hero của trang chủ và các trang con cao tối thiểu bằng viewport. Nút liên hệ và lên đầu trang cố định ở hai góc dưới; Facebook/Zalo chỉ là bản mock, không dẫn đến URL giả.
## Status
Đã chốt font, màu, stack. Nội dung demo phải được gắn nhãn và noindex cho tới khi được duyệt. Không dùng ảnh stock để nhận diện một tổ chức hoặc người hành nghề cụ thể.
