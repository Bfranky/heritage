import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { HARRITAGE } from "@/lib/harritage";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${HARRITAGE.name} | Quail Birds, Eggs, Battery Cages & Poultry in Calabar`,
  description:
    "Calabar-based poultry and farm-equipment supplier at Efut Abua. Quail birds (41-day point-of-lay), fresh quail eggs, day-old broilers, turkeys, galvanized battery cages, and quail farming advisory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: HARRITAGE.name,
    description: metadata.description,
    telephone: HARRITAGE.phonePrimary,
    email: HARRITAGE.email,
    openingHours: "Mo-Su 00:00-23:59",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7 Onitsha St, off Mbukpa Street, Efut Abua",
      addressLocality: "Calabar",
      postalCode: "540281",
      addressRegion: "Cross River State",
      addressCountry: "NG",
    },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-pine antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
