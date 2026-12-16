import "./globals.css";
import type { Metadata } from "next";
import NotFoundCard from "@/components/NotFoundCard";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı | Cihangir Ev Yemekleri & Pide",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return <NotFoundCard />;
}
