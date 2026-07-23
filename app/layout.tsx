import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const metadata: Metadata = { title: { default: "ELWEAR — Bloom Different", template: "%s — ELWEAR" }, description: "Designed in Delhi. Worn everywhere.", metadataBase: new URL("https://elwear.example"), openGraph: { title: "ELWEAR", description: "Bloom Different." } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><StoreProvider><Header />{children}<Footer /></StoreProvider></body></html>; }
