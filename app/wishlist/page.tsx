"use client";
import Link from "next/link";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
export default function Wishlist(){const {wishlist}=useStore();const saved=products.filter(p=>wishlist.includes(p.slug));return <main className="pt-28 px-5 pb-20 md:px-10"><p className="text-[10px] tracking-widest">SAVED PIECES</p><h1 className="editorial text-6xl md:text-8xl mt-4">WISHLIST</h1>{saved.length?<div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">{saved.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="mt-14 text-sm"><p>Nothing saved just yet.</p><Link href="/shop" className="inline-block mt-5 underline underline-offset-4 text-xs tracking-widest">DISCOVER THE DROP</Link></div>}</main>}
