import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plant Collection | Indoor & Outdoor Green Plants with Care Guides",
  description: "Browse our complete collection of indoor and outdoor green plants with detailed care guides. Learn about watering, light requirements, and common problems.",
  keywords: "green plants, indoor plants, outdoor plants, plant care guides, watering tips, plant care, houseplants, gardening",
  openGraph: {
    title: "Plant Collection | Indoor & Outdoor Green Plants with Care Guides",
    description: "Browse our complete collection of indoor and outdoor green plants with detailed care guides. Learn about watering, light requirements, and common problems.",
    url: "https://greenplants.com/plants",
    siteName: "Green Plants",
    images: [
      {
        url: "/og-image-plants.jpg",
        width: 1200,
        height: 630,
        alt: "Green Plants Collection - Indoor & Outdoor Plants with Care Guides",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default metadata;
