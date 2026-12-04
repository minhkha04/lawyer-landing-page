import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact";
import { PageHero, Eyebrow } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
export const metadata: Metadata = pageMetadata("Liên hệ", "Kênh liên hệ chính thức và lưu ý bảo mật thông tin trước khi trao đổi hồ sơ pháp lý.", "/lien-he/");
export default function ContactPage() { return <><PageHero eyebrow="LIÊN HỆ" title="Bắt đầu bằng một cuộc trao đổi." description="Kênh liên hệ chính thức sẽ được cập nhật ngay khi hoàn tất xác minh danh tính tổ chức hành nghề. Để bảo đảm an toàn thông tin, vui lòng không gửi bản gốc hoặc dữ liệu nhạy cảm qua các kênh chưa được xác nhận." image="/images/library.webp" /><section className="section-pad contact-section"><div className="shell contact-layout"><div><Eyebrow>THÔNG TIN & BẢO MẬT</Eyebrow><h2>Trao đổi đúng kênh, bảo mật từ đầu.</h2><p>Website không sử dụng biểu mẫu thu thập hồ sơ vụ việc trực tuyến. Khi kết nối qua kênh chính thức, luật sư phụ trách sẽ hướng dẫn phương thức chuyển giao tài liệu bảo mật phù hợp.</p></div><ContactDetails /></div></section></>; }
