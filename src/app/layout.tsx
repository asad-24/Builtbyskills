import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://builtbyskills.com"),
  title: "Builtbyskills | Learn Digital Skills & Start Earning",
  description:
    "Learn AI-powered performance marketing and advanced graphic design, Shopify, Amazon, and eBay with practical classes and free Fiverr mentorship at Builtbyskills.",
  openGraph: {
    title: "Builtbyskills | Learn Digital Skills & Start Earning",
    description:
      "AI-powered performance marketing and advanced graphic design, practical live classes, and free Fiverr mentorship for modern digital careers.",
    siteName: "Builtbyskills",
    images: [
      {
        url: "/img/builtbyskills-hero.png",
        width: 1200,
        height: 900,
        alt: "Builtbyskills digital skills dashboard visual",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080808]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
