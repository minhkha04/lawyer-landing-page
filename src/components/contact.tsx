import { site } from "@/content/site";

export function ContactDetails() {
  const links = [
    { label: "Điện thoại", value: site.phone, href: `tel:${site.phone.replace(/[^+0-9]/g, "")}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Zalo", value: site.zalo ? "Trao đổi qua Zalo" : "", href: site.zalo },
  ].filter(item => item.value);
  return <div className="contact-details">{links.length ? links.map(item => <a key={item.label} href={item.href} className="contact-row"><span>{item.label}</span><strong>{item.value}</strong></a>) : <div className="contact-empty"><h2>Kênh liên hệ đang được cập nhật</h2><p>Đây là bản xem trước. Chúng tôi chưa tiếp nhận yêu cầu tư vấn qua website này.</p></div>}{site.address && <p className="contact-extra"><strong>Văn phòng</strong>{site.address}</p>}{site.hours && <p className="contact-extra"><strong>Giờ làm việc</strong>{site.hours}</p>}</div>;
}
