import type { Metadata, Viewport } from "next";
import { Montserrat, Raleway } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

export const viewport: Viewport = {
  themeColor: "#12263f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: `${site.name} | Conseil en gestion de patrimoine en Mayenne`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "conseil en gestion de patrimoine",
    "Blanchard Essor & Patrimoine",
    "optimisation fiscale",
    "bilan patrimonial",
    "Mayenne",
    "Laval",
    "assurance-vie",
    "transmission de patrimoine",
    "préparation retraite",
  ],
  authors: [{ name: site.advisor }],
  creator: site.advisor,
  publisher: site.name,
  alternates: {
    canonical: `${site.url}/`,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Stratégie fiscale et patrimoniale`,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: `${site.name} | Conseil en gestion de patrimoine`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  description: site.description,
  founder: {
    "@type": "Person",
    name: site.advisor,
    jobTitle: site.role,
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Mayenne",
  },
  serviceType: [
    "Optimisation fiscale",
    "Constitution et rendement du patrimoine",
    "Transmission et retraite",
    "Bilan patrimonial",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${raleway.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:font-semibold"
        >
          Aller au contenu principal
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
