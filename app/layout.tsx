import type { Metadata } from "next";
import { DM_Sans, Manrope, Playfair_Display, Lato, Montserrat, Great_Vibes } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { Analytics } from "@/components/Analytics";
import { siteConfig } from "@/content/site";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: {
    default: "The Royalens Suites & Service Apartments | Corporate Housing Sector 51, Gurugram",
    template: "%s | The Royalens Suites & Service Apartments",
  },
  description:
    "B2B corporate serviced apartments in Sector 51, Gurugram near Mall Fifty One and Artemis Hospital. Monthly & long-stay contracts with GST invoicing.",
  keywords: [
    "serviced apartments Sector 51 Gurgaon",
    "corporate serviced apartments Gurugram",
    "long stay apartments near Artemis Hospital",
    "B2B corporate housing Gurgaon",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.brand.siteUrl,
    siteName: siteConfig.brand.fullName,
    title: "The Royalens Suites & Service Apartments | Corporate Housing Gurugram",
    description:
      "Fully serviced, home-like suites for corporate teams in Sector 51, Gurugram. B2B monthly & long-stay contracts.",
    images: [{ url: "/images/royalens/royalens-2.png", width: 1200, height: 800, alt: siteConfig.hero.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Royalens Suites & Service Apartments | Sector 51, Gurugram",
    description:
      "B2B corporate serviced apartments in Sector 51, Gurugram. Built for extended business stays.",
    images: ["/images/royalens/royalens-2.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.brand.fullName,
    description: siteConfig.brand.description,
    url: siteConfig.brand.siteUrl,
    email: siteConfig.brand.email,
    telephone: siteConfig.brand.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 152, Sector 51",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122003",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable} ${playfair.variable} ${lato.variable} ${montserrat.variable} ${greatVibes.variable} antialiased`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="google-site-verification" content="eFhW6d2g3fflxHgifKMreGlmhO1expD9MFyfrcImZcg" />
        <meta name="business-profile-verification" content="WKQA2W-3VBosRwb_XpJ2teaLUIPvfObwz4FurPouk0s" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3D3833]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
