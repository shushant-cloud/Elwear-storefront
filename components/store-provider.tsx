"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "@/lib/catalog";
type Store = { cart: Product[]; wishlist: string[]; add: (p: Product) => void; toggleWish: (slug:string) => void; cartOpen: boolean; setCartOpen: (value:boolean) => void };
const StoreContext = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) { const [cart,setCart]=useState<Product[]>([]); const [wishlist,setWishlist]=useState<string[]>([]); const [cartOpen,setCartOpen]=useState(false); const value=useMemo(()=>({cart,wishlist,cartOpen,setCartOpen,add:(p:Product)=>{setCart(c=>[...c,p]);setCartOpen(true)},toggleWish:(slug:string)=>setWishlist(w=>w.includes(slug)?w.filter(x=>x!==slug):[...w,slug])}),[cart,wishlist,cartOpen]); return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>; }
export const useStore=()=>{ const store=useContext(StoreContext); if(!store) throw new Error("StoreProvider missing"); return store; };
