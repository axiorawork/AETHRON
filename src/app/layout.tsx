import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AETHRON",
  description: "A cinematic futuristic 3D experience crafted beyond conventional digital design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased bg-[#050505] text-[#f5f5f5] font-sans selection:bg-[#d4a24c] selection:text-[#050505]">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
