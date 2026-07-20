import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://commercial.pro-miller.com"),
  title: "Commercial Appliance Repair Orlando | pro miller appliance repair",
  description:
    "Commercial appliance repair in Orlando, Kissimmee, Davenport, and Central Florida. Refrigeration, restaurant equipment, ice machines, ovens, fryers, dishwashers, and laundry. Call (689) 589-2424.",
  keywords: [
    "commercial appliance repair Orlando",
    "commercial refrigerator repair Orlando",
    "restaurant equipment repair Orlando",
    "commercial kitchen equipment repair",
    "walk-in cooler repair Orlando",
    "commercial ice machine repair",
    "conveyor pizza oven repair",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Commercial Appliance Repair in Orlando | pro miller appliance repair",
    description: "Fast, professional commercial equipment repair across Greater Orlando and Central Florida.",
    url: "/",
    siteName: "pro miller appliance repair",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
