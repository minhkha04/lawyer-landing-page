# Architecture
- src/app: layout, page, globals.css, robots.ts, sitemap.ts.
- src/content/site.ts: typed static content và publication flag.
- src/components: header, section, contact, optional sections.
- public: tài nguyên có quyền sử dụng.
- Static export (out/), Docker multi-stage, Nginx static server.
- Không API, database, authentication, CMS, external form.
- Metadata chỉ index khi isPublished và domain hợp lệ; sitemap chỉ có URL khi publish.
- Các thành phần UI dùng Tailwind semantic tokens, không hardcode màu. Không thêm dependency nếu HTML/CSS native đáp ứng.
