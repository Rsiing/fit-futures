import type { Metadata, Viewport } from "next";
import { Oxanium } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const oxanium = Oxanium({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: '--font-oxanium',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "FitFutures — Streetwear & Sneaker Marketplace",
  description: "Buy and sell authentic streetwear and sneakers. Supreme, Palace, Jordan, Yeezy and more.",
  keywords: ["streetwear", "sneakers", "marketplace", "supreme", "jordan", "yeezy", "palace", "bape"],
  openGraph: {
    title: "FitFutures — Streetwear & Sneaker Marketplace",
    description: "Buy and sell authentic streetwear and sneakers.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#111111',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={oxanium.variable}>
      <body className="bg-[#111] text-white antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
