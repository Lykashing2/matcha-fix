import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matchafix.kh"), // PLACEHOLDER — update with real domain
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
  title: "Matcha Fix — Real Matcha, Made Right. Phnom Penh.",
  description:
    "Phnom Penh's favorite matcha in TK, Factory PNH, and Santhormuk. Cold whisk, Biscoff, Sea Salt, and more. Three locations. Delivery citywide.",
  openGraph: {
    title: "Matcha Fix — Real Matcha, Made Right.",
    description:
      "Phnom Penh's favorite matcha in TK, Factory PNH, and Santhormuk. Cold whisk, Biscoff, Sea Salt, and more. Three locations. Delivery citywide.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Matcha Fix cold whisk matcha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matcha Fix — Real Matcha, Made Right.",
    description: "Phnom Penh's favorite matcha. Two locations. Delivery citywide.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FoodEstablishment",
      name: "Matcha Fix — BKK1",
      description: "Phnom Penh's favorite matcha specialty cafe.",
      telephone: "+85596321799",
      priceRange: "$",
      servesCuisine: "Matcha, Tea",
      openingHours: "Mo-Su 06:30-18:00",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phnom Penh",
        addressCountry: "KH",
      },
      sameAs: ["https://www.instagram.com/matchafix.kh"],
    },
    {
      "@type": "FoodEstablishment",
      name: "Matcha Fix — Toul Kork",
      description: "Phnom Penh's favorite matcha specialty cafe.",
      telephone: "+85596321799",
      priceRange: "$",
      servesCuisine: "Matcha, Tea",
      openingHours: "Mo-Su 06:30-18:00",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Unit 01-60 Street 335",
        addressLocality: "Phnom Penh",
        postalCode: "120407",
        addressCountry: "KH",
      },
      sameAs: ["https://www.instagram.com/matchafix.kh"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
