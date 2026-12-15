import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import { LanguageProvider } from "@/components/LanguageProvider";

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

const SITE_URL = "https://asanzakat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "AsanZakat — Simple, Accurate & Trustworthy Zakat Calculator for Pakistan",
    template: "%s | AsanZakat Pakistan",
  },
  description:
    "Calculate your yearly Zakat accurately in PKR according to Hanafi principles in Pakistan. Supports cash, bank accounts, 18K–24K gold jewelry in tola or grams, silver, committees (BC), prize bonds, business stock, and immediate debts.",
  keywords: [
    "Zakat calculator Pakistan",
    "AsanZakat",
    "online Zakat calculator PKR",
    "gold Zakat calculator tola",
    "22K gold Zakat Pakistan",
    "Hanafi Zakat calculator",
    "silver Nisab Pakistan",
    "Zakat on committee BC",
    "Zakat on prize bonds",
    "Zakat rules in simple English",
  ],
  authors: [{ name: "AsanZakat" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: "AsanZakat",
    title:
      "AsanZakat — Simple, Accurate & Trustworthy Zakat Calculator for Pakistan",
    description:
      "Free, private household Zakat calculator for Pakistan with 18K–24K gold purity, tola/gram support, Silver & Gold Nisab, committees (BC), prize bonds, and printable PDF summary.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "AsanZakat Islamic emblem logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "AsanZakat — Pakistan Household Zakat Calculator",
    description:
      "Calculate your yearly Zakat in PKR for cash, bank balances, 18K–24K gold jewelry, silver, committees, and business stock.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F5132",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AsanZakat",
  url: SITE_URL,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "A simple, accurate, and trustworthy Zakat calculator for households in Pakistan supporting PKR, gold jewelry (18K–24K in tola or grams), silver, committees (BC), prize bonds, and Hanafi Nisab rules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "PKR",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AmbientBackdrop />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
