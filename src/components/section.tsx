import Image from "next/image";
import type { Entry } from "@/content/site";

export function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return <section className="page-hero" data-scroll-parallax><div className="page-hero-image"><Image src={image} alt="" fill priority sizes="100vw" /></div><div className="page-hero-shade" /><div className="shell page-hero-inner"><div><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p className="lead">{description}</p></div></div></section>;
}
export function AreaList({ items }: { items: Entry[] }) { return <div className="area-list">{items.map((item, index) => <article className="area-row" key={item.title}><span className="area-number">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>; }
export function Callout() { return <section className="callout"><div className="shell callout-inner"><div><Eyebrow>BẮT ĐẦU TỪ ĐÂU?</Eyebrow><h2>Mỗi vấn đề cần một cuộc trao đổi đúng trọng tâm.</h2></div><a className="button button-gold" href="/lien-he/">Xem cách liên hệ</a></div></section>; }
