import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Nav } from "@/components/nav";
export const metadata: Metadata = { title: "Campus Resource Booking", description: "Find and borrow campus lab equipment" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="min-h-screen bg-slate-50 text-slate-900"><Providers><header className="bg-slate-900 px-6 py-5 text-white"><div className="mx-auto max-w-5xl"><p className="mb-4 text-xl font-bold">Campus Resource Booking</p><Nav /></div></header><main className="mx-auto min-h-[75vh] max-w-5xl px-6 py-10">{children}</main><footer className="border-t bg-white px-6 py-6 text-center text-sm text-slate-600">AWT_Lab_Terminal · FA23-BCS-040 · CSC337 Lab Final</footer></Providers></body></html>;
}

