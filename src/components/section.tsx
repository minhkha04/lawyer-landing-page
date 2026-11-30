import type {ReactNode} from "react";
import type {Entry} from "@/content/site";
export function Section({id,kicker,title,children,dark=false,white=false}:{id:string;kicker:string;title:string;children:ReactNode;dark?:boolean;white?:boolean}){
 return <section id={id} className={(dark?"bg-primary text-white":white?"bg-white text-primary":"bg-ivory text-primary")+" py-16 md:py-24"}><div className="mx-auto max-w-7xl px-5 lg:px-12"><div className="mb-10 max-w-3xl"><p className={(dark?"text-accent":"text-gold-dark")+" mb-4 text-xs font-semibold uppercase tracking-[.2em]"}>{kicker}</p><h2 className="font-heading text-[30px] font-medium leading-tight md:text-[44px]">{title}</h2></div>{children}</div></section>;
}
export function EntryGrid({items,dark=false}:{items:Entry[];dark?:boolean}){
 return <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">{items.map((item,i)=><article key={item.title} className={(dark?"bg-dark-surface text-white":"bg-white text-primary")+" p-7 md:p-9"}><span className={(dark?"text-accent":"text-gold-dark")+" text-xs font-semibold tracking-widest"}>{String(i+1).padStart(2,"0")} /</span><h3 className="mt-6 font-heading text-[22px] font-semibold md:text-[26px]">{item.title}</h3><p className={(dark?"text-soft":"text-muted")+" mt-4 text-sm leading-7"}>{item.description}</p></article>)}</div>;
}
export function OptionalSection({id,title,items}:{id:string;title:string;items:Entry[]}){
 if(!items.length)return null;
 return <Section id={id} kicker="Hồ sơ chuyên môn" title={title}><EntryGrid items={items}/></Section>;
}
