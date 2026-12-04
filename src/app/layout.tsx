import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { ScrollEffects } from "@/components/scroll-effects";
import { site, published } from "@/content/site";
import "./globals.css";

const heading = localFont({ src: "../assets/fonts/yeseva-one-regular.woff2", variable: "--font-yeseva", display: "swap" });
const script = localFont({ src: "../assets/fonts/montecarlo-montecarlo-regular.woff2", variable: "--font-montecarlo", display: "swap" });
const body = localFont({ src: "../assets/fonts/roboto-roboto-regular.woff2", variable: "--font-roboto", display: "swap" });
const title = site.name ? `${site.name} | Tư vấn pháp lý` : "Công ty luật | Bản giới thiệu";
export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name || "Công ty luật"}` },
  description: site.intro,
  ...(published ? { metadataBase: new URL(site.domain) } : {}),
  robots: { index: published, follow: published, googleBot: { index: published, follow: published } },
  openGraph: { title, description: site.intro, type: "website", locale: "vi_VN", ...(published ? { url: site.domain, images: [{ url: "/images/courthouse.webp", width: 1600, height: 2133, alt: "Cột đá kiến trúc minh họa cho trang giới thiệu" }] } : {}) },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" className={`${heading.variable} ${script.variable} ${body.variable}`}><body><a className="skip-link" href="#main">Bỏ qua điều hướng</a>{!published && <div className="preview-bar">BẢN XEM TRƯỚC · Nội dung minh họa, chưa phải thông tin của một công ty luật đã xác thực.</div>}<Header /><main id="main">{children}</main><Footer /><FloatingActions /><ScrollEffects /></body></html>;
}
