import type { Metadata } from "next";
import { Playfair_Display, Be_Vietnam_Pro } from "next/font/google";
import { site, published } from "@/content/site";
import "./globals.css";
const heading = Playfair_Display({ subsets: ["latin","vietnamese"], variable: "--font-playfair", display:"swap" });
const body = Be_Vietnam_Pro({ subsets: ["latin","vietnamese"], weight:["400","500","600","700"], variable:"--font-vietnam", display:"swap" });
const title = site.name ? site.name + " | Luật sư" : "Luật sư | Landing page mẫu";
export const metadata: Metadata = {
  title, description: site.intro,
  ...(published ? {metadataBase:new URL(site.domain),alternates:{canonical:"/"}} : {}),
  robots: { index: published, follow: published },
  openGraph: {title,description:site.intro,type:"website",locale:"vi_VN",...(published?{url:site.domain}:{})}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="vi" className={heading.variable+" "+body.variable}><body>{children}</body></html>;
}
