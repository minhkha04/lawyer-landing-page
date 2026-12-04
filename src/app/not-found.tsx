import type { Metadata } from "next";
import { Eyebrow } from "@/components/section";

export const metadata: Metadata = { title: "Không tìm thấy trang", robots: { index: false, follow: false } };

export default function NotFound() { return <section className="page-hero not-found-hero"><div className="shell page-hero-inner"><div><Eyebrow>KHÔNG TÌM THẤY TRANG</Eyebrow><h1>Trang này không còn ở đây.</h1><p className="lead">Đường dẫn có thể đã thay đổi. Bạn có thể trở về trang chủ để tiếp tục xem nội dung giới thiệu.</p><a className="button button-gold not-found-link" href="/">Về trang chủ</a></div></div></section>; }
