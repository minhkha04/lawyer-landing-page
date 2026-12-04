"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

const links = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu/" },
  { label: "Lĩnh vực", href: "/linh-vuc/" },
  { label: "Quy trình", href: "/quy-trinh/" },
  { label: "Liên hệ", href: "/lien-he/" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header">
    <div className="shell header-inner">
      <a href="/" className="brand" aria-label="Về trang chủ"><span><strong>{site.name || "CÔNG TY LUẬT"}</strong><small>LEGAL PRACTICE · BẢN DEMO</small></span></a>
      <nav className="desktop-nav" aria-label="Điều hướng chính">{links.map(link => <a key={link.href} href={link.href} aria-current={pathname === link.href || pathname + "/" === link.href ? "page" : undefined}>{link.label}</a>)}</nav>
      <a className="header-cta" href="/lien-he/">Trao đổi với chúng tôi</a>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "Đóng" : "Menu"}</button>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Điều hướng di động">{links.map(link => <a key={link.href} href={link.href} aria-current={pathname === link.href || pathname + "/" === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}</nav>}
  </header>;
}
