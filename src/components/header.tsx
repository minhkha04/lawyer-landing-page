"use client";
import {useState} from "react";
import {site} from "@/content/site";
const links=[["Giới thiệu","about"],["Chuyên môn","practice"],["Dịch vụ","services"],["Quy trình","process"],["Liên hệ","contact"]];
export function Header(){
 const [open,setOpen]=useState(false);
 return <header className="sticky top-0 z-50 border-b border-line bg-ivory">
  <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 lg:px-12">
    <a href="#top" className="flex items-center gap-3" aria-label="Trang chủ"><span className="grid size-10 place-items-center border border-gold-dark font-heading text-xl text-primary">L.</span><span><span className="block font-heading text-xl font-semibold text-primary">{site.name||"LUẬT SƯ"}</span><span className="block text-[10px] tracking-[.18em] text-muted">LEGAL COUNSEL</span></span></a>
    <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 lg:flex">{links.map(([label,id])=><a key={id} href={"#"+id} className="text-sm font-medium text-primary hover:text-gold-dark">{label}</a>)}</nav>
    <a className="hidden bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-dark-surface lg:block" href="#contact">Liên hệ tư vấn ↗</a>
    <button type="button" className="min-h-11 border border-line px-4 text-sm lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open?"Đóng":"Menu"}</button>
  </div>
  {open&&<nav id="mobile-menu" aria-label="Điều hướng di động" className="grid gap-1 border-t border-line px-5 py-3 lg:hidden">{links.map(([label,id])=><a className="py-3 text-primary" key={id} href={"#"+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav>}
 </header>;
}
