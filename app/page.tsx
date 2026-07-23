import Link from "next/link";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

const benefits = [
  ["◇", "PREMIUM QUALITY", "280 GSM COTTON"],
  ["▣", "DTF PRINT", "LONG LASTING"],
  ["↻", "EASY RETURNS", "7 DAY RETURNS"],
  ["▱", "SECURE PAYMENTS", "100% SAFE CHECKOUT"],
];

export default function Home() {
  return <main className="bg-black text-white pt-[84px]">
    <section className="relative min-h-[650px] md:min-h-[740px] overflow-hidden flex items-end">
      <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1900&q=90" alt="ELWEAR campaign" className="absolute inset-0 h-full w-full object-cover opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent" />
      <div className="relative px-6 pb-16 md:px-14 md:pb-20 max-w-3xl">
        <p className="text-[10px] tracking-[.32em] mb-4">LUXURY STREETWEAR / DELHI</p>
        <h1 className="font-black italic uppercase leading-[.82] tracking-[-.07em] text-[clamp(3.6rem,7vw,7.5rem)]">Wear the culture.<br/>Own the streets.</h1>
        <Link href="/shop" className="inline-block mt-8 bg-white text-black px-6 py-4 text-[10px] font-bold tracking-[.15em]">SHOP NOW →</Link>
      </div>
      <div className="absolute right-7 bottom-14 hidden md:flex flex-col gap-8 text-[10px] tracking-widest"><span>01</span><i className="block h-10 w-px bg-white"/><span className="opacity-60">03</span></div>
    </section>
    <section className="grid grid-cols-2 md:grid-cols-4 border-y border-white/15">{benefits.map(([icon,title,text]) => <div key={title} className="flex gap-3 items-center px-5 py-6 md:px-8 border-r border-white/15 last:border-0"><span className="text-2xl">{icon}</span><div><p className="text-[9px] font-bold tracking-wider">{title}</p><p className="text-[8px] text-neutral-400 mt-1 tracking-wider">{text}</p></div></div>)}</section>
    <ProductShelf eyebrow="NEW ARRIVALS" title="FRESH DROPS" list={products.slice(0,4)} />
    <ProductShelf eyebrow="MOST WANTED" title="BEST SELLERS" list={products.slice(3,7)} />
    <section className="grid md:grid-cols-2 border-y border-white/15 my-8"><img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1500&q=85" alt="ELWEAR story" className="h-[370px] w-full object-cover grayscale"/><div className="p-8 md:p-14 flex flex-col justify-center bg-[#101010]"><p className="text-[9px] tracking-[.25em]">OUR STORY</p><h2 className="mt-4 font-black italic uppercase text-4xl md:text-6xl leading-[.86] tracking-[-.06em]">Built different.<br/>Made to last.</h2><p className="mt-6 max-w-sm text-xs leading-6 text-neutral-400">ELWEAR is an Indian luxury streetwear label made for people who lead with their own point of view. Designed to become part of your everyday uniform.</p><Link href="/about" className="mt-7 text-[10px] font-bold tracking-widest">READ OUR STORY →</Link></div></section>
    <section className="px-5 pb-14 md:px-10"><div className="flex justify-between items-center"><h2 className="font-black italic tracking-[-.04em] text-2xl">@ELWEAR.IN</h2><span className="text-[9px] tracking-widest">FOLLOW THE MOVEMENT</span></div><div className="grid grid-cols-3 md:grid-cols-6 gap-1 mt-5">{products.concat(products).slice(0,6).map((p,i)=><img key={`${p.slug}-${i}`} src={p.images[i%2]} alt="ELWEAR Instagram" className="aspect-square object-cover grayscale hover:grayscale-0 transition"/>)}</div></section>
  </main>;
}

function ProductShelf({ eyebrow, title, list }: { eyebrow: string; title: string; list: typeof products }) {
  return <section className="px-5 pt-14 pb-5 md:px-10"><div className="flex justify-between items-end mb-6"><div><p className="text-[9px] tracking-[.24em] text-neutral-400">{eyebrow}</p><h2 className="font-black italic text-3xl tracking-[-.05em] mt-2">{title}</h2></div><Link href="/shop" className="text-[9px] font-bold tracking-widest">VIEW ALL →</Link></div><div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-8">{list.map(p=><ProductCard key={p.slug} product={p} dark/>)}</div></section>;
}
