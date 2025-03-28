import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Green Plants | Indoor & Outdoor Plants for Your Home",
  description: "Discover the beauty of green plants for your home and garden. Find detailed care guides for indoor and outdoor plants to help them thrive.",
  keywords: "green plants, indoor plants, outdoor plants, plant care, houseplants, gardening, sustainable plants, plant care guides",
  openGraph: {
    title: "Green Plants | Indoor & Outdoor Plants for Your Home",
    description: "Discover the beauty of green plants for your home and garden. Find detailed care guides for indoor and outdoor plants.",
    url: "https://greenplants.com",
    siteName: "Green Plants",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Green Plants - Indoor & Outdoor Plants for Your Home",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
      <GoogleAnalytics gaId="G-Z3CCKS2873" />
    </html>
  );
}
