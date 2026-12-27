import type { Metadata } from "next";
import "./globals.css";
import { Newsreader, Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { dictionaries } from "@/lib/i18n/dictionary";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: dictionaries.es.meta.title,
  description: dictionaries.es.meta.description,
  openGraph: {
    title: dictionaries.es.meta.title,
    description: dictionaries.es.meta.description,
    url: siteUrl,
    siteName: "Alfredo Navarro Tejeda",
    locale: "es_PE",
    type: "website",
  },
};

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${newsreader.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans bg-bg text-text">
        <PersonJsonLd />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
