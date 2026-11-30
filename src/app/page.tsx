import Image from "next/image";
import {Header} from "@/components/header";
import {Section,EntryGrid,OptionalSection} from "@/components/section";
import {Contact} from "@/components/contact";
import {site,published} from "@/content/site";
export default function Home(){
 return <>
 <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:p-3">Bỏ qua điều hướng</a>
 <div id="top"/>
 {!published&&<div className="bg-accent px-4 py-2 text-center text-xs font-medium text-primary">BẢN XEM TRƯỚC — Nội dung minh họa, chưa phải hồ sơ luật sư đã xác thực.</div>}
 <Header/>
 <main id="main">
 <section className="overflow-hidden bg-primary text-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_.85fr] md:py-24 lg:px-12">
 <div><p className="mb-7 flex items-center gap-3 text-xs font-semibold tracking-[.2em] text-accent"><span className="h-px w-10 bg-accent"/>{site.role.toUpperCase()}</p>
 {site.name&&<p className="mb-3 font-heading text-2xl text-accent">{site.name}</p>}
 <h1 className="font-heading text-[38px] font-medium leading-[1.15] md:text-[56px] lg:text-[64px]">Vững vàng pháp lý.<br/><span className="text-accent">An tâm tương lai.</span></h1>
 <p className="mt-7 max-w-lg text-[15px] leading-8 text-soft md:text-base">{site.intro}</p>
 <div className="mt-9 flex flex-wrap gap-3"><a href="#contact" className="bg-accent px-6 py-4 text-sm font-semibold text-primary transition hover:bg-ivory">Liên hệ tư vấn ↗</a><a href="#about" className="border border-dark-line px-6 py-4 text-sm font-medium hover:border-accent">Tìm hiểu thêm ↓</a></div>
 <p className="mt-10 text-xs tracking-[.14em] text-soft">CHÍNH TRỰC · TẬN TÂM · TRÁCH NHIỆM</p></div>
 <div className="relative mx-auto w-full max-w-md border border-dark-line p-3"><div className="relative aspect-[4/5] overflow-hidden bg-dark-surface">
 {site.portrait?<Image src={site.portrait} alt={"Chân dung luật sư "+site.name} fill sizes="(max-width: 768px) 100vw, 450px" className="object-cover" preload/>:<div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center"><svg viewBox="0 0 100 100" className="size-28 text-accent" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M50 12v66M22 86h56M35 78h30M15 34h70M22 34 8 64h28L22 34ZM78 34 64 64h28L78 34Z"/><circle cx="50" cy="25" r="3"/></svg><span className="font-heading text-3xl text-accent">Legal counsel</span><span className="text-xs tracking-widest text-soft">VỊ TRÍ ẢNH CHÂN DUNG THẬT</span></div>}
 </div><span className="absolute -bottom-3 right-5 bg-accent px-4 py-2 text-[10px] font-semibold tracking-widest text-primary">PERSONAL BRANDING</span></div>
 </div></section>
 <OptionalSection id="trust" title="Thông tin hành nghề" items={site.trust}/>
 <Section id="about" kicker="01 / Giới thiệu" title={site.name?"Luật sư "+site.name:"Đồng hành từ những điều rõ ràng."}><div className="grid gap-8 md:grid-cols-[1.3fr_.7fr]"><p className="max-w-2xl text-base leading-9 text-muted">{site.about}</p><blockquote className="border-l-2 border-accent pl-6 font-heading text-2xl leading-relaxed">“Hiểu đúng vấn đề là bước đầu tiên để bảo vệ quyền lợi.”</blockquote></div></Section>
 <Section id="practice" kicker="02 / Chuyên môn" title="Lĩnh vực hành nghề" white><p className="mb-8 text-sm text-muted">{published?"Các lĩnh vực hỗ trợ pháp lý.":"Danh mục minh họa — cần xác nhận chuyên môn thực tế trước khi công bố."}</p><EntryGrid items={site.areas}/></Section>
 <Section id="services" kicker="03 / Dịch vụ" title="Giải pháp pháp lý theo nhu cầu"><div className="grid gap-4 md:grid-cols-2">{site.services.map((s,i)=><article key={s.title} className="flex gap-5 border-b border-line py-6"><span className="font-heading text-2xl text-gold-dark">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-heading text-[22px] md:text-[26px]">{s.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{s.description}</p></div></article>)}</div></Section>
 <Section id="values" kicker="04 / Giá trị" title="Nền tảng của sự tin cậy" white><EntryGrid items={site.values}/></Section>
 <OptionalSection id="career" title="Hành trình nghề nghiệp" items={site.career}/>
 <OptionalSection id="cases" title="Vụ việc tiêu biểu" items={site.cases}/>
 <Section id="process" kicker="05 / Quy trình" title="Từng bước, rõ ràng và minh bạch." dark><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{site.process.map((s,i)=><article key={s.title} className="border-t border-dark-line pt-6"><span className="font-heading text-4xl text-accent">0{i+1}</span><h3 className="mt-5 font-heading text-2xl">{s.title}</h3><p className="mt-3 text-sm leading-7 text-soft">{s.description}</p></article>)}</div></Section>
 <OptionalSection id="testimonials" title="Phản hồi khách hàng" items={site.testimonials}/>
 <OptionalSection id="credentials" title="Bằng cấp và chứng nhận" items={site.credentials}/>
 <OptionalSection id="insights" title="Góc nhìn pháp lý" items={site.insights}/>
 <Section id="faq" kicker="06 / Câu hỏi thường gặp" title="Những điều bạn có thể muốn biết" white><div className="max-w-4xl divide-y divide-line border-y border-line">{site.faq.map(f=><details key={f.title} className="group py-5"><summary className="flex list-none items-center justify-between gap-4 font-medium text-primary">{f.title}<span aria-hidden="true" className="text-xl text-gold-dark transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{f.description}</p></details>)}</div></Section>
 <Contact/>
 </main>
 <footer className="border-t border-line bg-ivory"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-9 md:flex-row md:items-center md:justify-between lg:px-12"><div><p className="font-heading text-xl text-primary">{site.name||"LUẬT SƯ"}</p><p className="mt-2 max-w-xl text-xs leading-6 text-muted">Nội dung website chỉ mang tính giới thiệu, không thay thế ý kiến tư vấn cho vụ việc cụ thể. {published?"":"Bản mẫu chưa được xác thực."}</p></div><a href="#top" className="text-sm font-medium text-gold-dark">Về đầu trang ↑</a></div></footer>
 </>;
}
