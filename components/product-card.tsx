"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { money } from "@/lib/catalog";
import { useStore } from "./store-provider";
export function ProductCard({product,dark=false}:{product:Product;dark?:boolean}){const {wishlist,toggleWish}=useStore();return <article className={dark?'text-white':''}><Link href={`/products/${product.slug}`} className="group relative block overflow-hidden bg-mist aspect-[.77]"><motion.img whileHover={{scale:1.045}} transition={{duration:.6}} src={product.images[0]} alt={product.name} className="w-full h-full object-cover"/>{product.badge&&<span className="absolute top-3 left-3 text-[9px] bg-bone text-ink px-2 py-1 tracking-wider">{product.badge}</span>}<button onClick={e=>{e.preventDefault();toggleWish(product.slug)}} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-bone/80 text-sm text-ink">{wishlist.includes(product.slug)?'♥':'♡'}</button></Link><div className="pt-3 flex justify-between gap-2 text-xs"><div><Link href={`/products/${product.slug}`} className="font-medium">{product.name}</Link><p className={`mt-1 ${dark?'text-neutral-400':'text-neutral-500'}`}>{product.collection}</p></div><p>{money(product.price)}</p></div></article>}
