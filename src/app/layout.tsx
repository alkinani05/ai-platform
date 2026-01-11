import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "First Year AI Platform - Almustafa University",
  description: "Official student platform for AI Department 1st Year",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cn(cairo.className, "min-h-screen bg-slate-950 text-slate-50 antialiased")}>
        {children}
      </body>
    </html>
  );
}
