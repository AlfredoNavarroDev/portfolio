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
      <head>
        {/*
          Runs before hydration so the hero never flashes fully visible on a
          slow connection. GSAP's own .from() tween in Hero.tsx overrides
          this the instant it runs; this class is a one-shot pre-hide hint,
          not something Hero.tsx ever needs to remove. If JS never loads (or
          hydration is very slow), the class is never removed either — but
          the CSS rule that reads it only applies under
          prefers-reduced-motion: no-preference, and even then the hero
          markup is still present, just invisible, so nothing is lost
          structurally for a no-JS visitor beyond the animation itself.
        */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js-hero-pending');",
          }}
        />
      </head>
      <body className="font-sans bg-bg text-text">
        <PersonJsonLd />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
