import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingContact } from "@/components/floating-contact";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-noto-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default:
      "TMBD® Tabassum Marketing — Houses, Plots & Plazas for Sale/Rent in H-13 Islamabad | The Name of Trust",
    template: "%s | TMBD® Tabassum Marketing",
  },
  description:
    "Houses, plots, apartments, shops and commercial plazas in H-13, B-17, Faisal Hills, Top City and Mumtaz City — buy, sell or rent with Tabassum Marketing & Business Developers (TMBD®).",
  keywords: [
    "house for sale H-13 Islamabad",
    "5 marla house Islamabad",
    "plot for sale H-13",
    "plaza for sale Islamabad",
    "property dealer H-13",
    "near NUST house for sale",
    "B-17 apartment for sale",
  ],
  robots: siteConfig.isDemo
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: `${siteConfig.brand} — ${siteConfig.companyName}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const realEstateAgentJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteConfig.legalName,
    alternateName: siteConfig.brand,
    url: siteConfig.siteUrl,
    telephone: "+923437821354",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector H-13, near NUST & Srinagar Highway",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${notoUrdu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContact />
      </body>
    </html>
  );
}
