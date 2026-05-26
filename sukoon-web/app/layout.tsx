import type { Metadata } from "next";
import { Fraunces, Inter, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sukoon.care"),
  title: {
    default: "Sukoon — Care for your parents, even when you're far away",
    template: "%s · Sukoon",
  },
  description:
    "Sukoon places a trained, dedicated Care Manager in your parents' city — a real human who visits, coordinates doctors, handles emergencies, and keeps you in the loop. Eldercare for urban Indian families and the diaspora.",
  keywords: [
    "elder care India",
    "parents care Patna",
    "elder care Lucknow",
    "NRI parent care",
    "care manager for parents",
    "Sukoon eldercare",
  ],
  openGraph: {
    title: "Sukoon — A trusted human, a phone call away from your parents.",
    description:
      "A trained Care Manager in your parents' city. Doctor visits, medicines, emergencies, weekly reports — handled.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${tiro.variable}`}
    >
      <body className="min-h-screen bg-cream-50 text-ink-700 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-cream-50"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
