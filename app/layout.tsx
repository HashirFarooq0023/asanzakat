import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbientBackdrop from "@/components/AmbientBackdrop";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AsanZakat — Simple, Accurate & Trustworthy Zakat Calculator for Pakistan",
  description:
    "Calculate your yearly Zakat accurately according to Hanafi principles in Pakistan. Supports PKR, cash, bank accounts, gold jewelry (18K–24K in tola or grams), silver, committees, prize bonds, business stock, and eligible debts.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F5132",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${amiri.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F3EB] text-[#1C1917] relative">
        <AmbientBackdrop />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
