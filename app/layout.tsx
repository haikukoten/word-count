import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free Word Counter & Text Analysis Tool - Professional Character Count",
  description: "Professional word counter and text analysis tool. Count words, characters, paragraphs, and sentences instantly. Perfect for writers, students, and professionals worldwide. Free online character counter with advanced features.",
  keywords: "word counter, character counter, text analysis, word count tool, character count, text counter, writing tool, online word counter, free word counter, text statistics",
  openGraph: {
    title: "Free Word Counter & Text Analysis Tool - Professional Character Count",
    description: "Professional word counter and text analysis tool. Count words, characters, paragraphs, and sentences instantly. Perfect for writers, students, and professionals worldwide.",
    url: "https://countwords.org",
    siteName: "CountWords.org",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Word Counter & Text Analysis Tool - Professional Character Count",
    description: "Professional word counter and text analysis tool. Count words, characters, paragraphs, and sentences instantly. Perfect for writers, students, and professionals worldwide.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'verification-code-here',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "CountWords.org - Free Word Counter Tool",
              "description": "Professional word counter and text analysis tool. Count words, characters, paragraphs, and sentences instantly. Perfect for writers, students, and professionals worldwide.",
              "url": "https://countwords.org",
              "applicationCategory": "Productivity",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              },
              "featureList": [
                "Word counting",
                "Character counting",
                "Text analysis",
                "Case conversion",
                "Keyword density analysis",
                "Reading time estimation"
              ],
              "browserRequirements": "Requires JavaScript"
            })
          }}
        />
      </body>
    </html>
  );
}
