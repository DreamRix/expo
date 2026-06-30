import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | MotoShop — Pièces & Atelier",
    default: "MotoShop — Pièces détachées & Entretien moto",
  },
  description:
    "Spécialiste pièces détachées et accessoires moto. Catalogue Bihr disponible. Prise de rendez-vous atelier en ligne.",
  keywords: ["pièces moto", "accessoires moto", "entretien moto", "atelier moto", "Bihr"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-brand-black text-brand-light antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
