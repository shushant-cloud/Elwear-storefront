import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
export default function sitemap():MetadataRoute.Sitemap {const base='https://elwear.example'; return ['','/shop','/collections','/lookbook','/about','/contact'].map(url=>({url:base+url,lastModified:new Date()})).concat(products.map(p=>({url:`${base}/products/${p.slug}`,lastModified:new Date()})));}
