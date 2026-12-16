import type { Metadata } from "next";
import { Nunito, Great_Vibes } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import {
  CITY,
  OWNER_NAME,
  PHONE,
  PRICE_FROM,
  REGION,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  TECH,
} from "@/lib/site";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "McDrac | Software a la medida para tu negocio – Omar Morales",
    template: "%s | McDrac",
  },
  description:
    "Desarrollo de apps móviles, sistemas web, cotizadores, tiendas en línea y automatizaciones para negocios en Guadalajara y todo México, desde $500 MXN. Agenda una llamada de diagnóstico sin costo.",
  keywords: [
    "desarrollo de software a la medida",
    "desarrollador freelance México",
    "apps móviles Flutter",
    "sistemas web Next.js",
    "cotizador en línea",
    "tienda en línea",
    "desarrollo de apps en México",
    "desarrollador de software Guadalajara",
    "desarrollo de apps Guadalajara",
    "páginas web Guadalajara",
    "sistema para negocio",
    "automatización de negocios",
  ],
  authors: [{ name: OWNER_NAME, url: SITE_URL }],
  creator: OWNER_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: "McDrac | Software a la medida para tu negocio",
    description:
      "Apps, sistemas web y automatizaciones que hacen crecer tu negocio. Agenda una llamada gratis.",
    url: "https://www.mcdrac.com",
    siteName: "McDrac",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "McDrac | Software a la medida para tu negocio",
    description:
      "Apps, sistemas web y automatizaciones que hacen crecer tu negocio. Agenda una llamada gratis.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/apple-icon.png",
  },
};

import Footer from "@/components/layout/Footer";
import AmbientBackground from "@/components/ui/AmbientBackground";
import LanguageToggle from "@/components/ui/LanguageToggle";
import { LanguageProvider } from "@/context/LanguageContext";

// Quién es McDrac, qué ofrece y quién lo dirige, en formato schema.org.
const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "Mcdrac",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/og.png`,
      description: SITE_DESCRIPTION,
      founder: { "@id": `${SITE_URL}/#omar` },
      telephone: PHONE,
      priceRange: `Desde ${PRICE_FROM}`,
      currenciesAccepted: "MXN",
      address: {
        "@type": "PostalAddress",
        addressLocality: CITY,
        addressRegion: REGION,
        addressCountry: "MX",
      },
      areaServed: [
        { "@type": "City", name: CITY },
        { "@type": "Country", name: "México" },
        { "@type": "Place", name: "Latinoamérica" },
      ],
      availableLanguage: ["es", "en"],
      knowsAbout: TECH,
      sameAs: SOCIAL_LINKS,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE,
        contactType: "sales",
        availableLanguage: ["es", "en"],
      },
      potentialAction: {
        "@type": "ReserveAction",
        name: "Agendar llamada de diagnóstico sin costo",
        target: `${SITE_URL}/booking`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de desarrollo de software",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.description,
            provider: { "@id": `${SITE_URL}/#business` },
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#omar`,
      name: OWNER_NAME,
      jobTitle: "Desarrollador de software full stack",
      url: SITE_URL,
      worksFor: { "@id": `${SITE_URL}/#business` },
      knowsAbout: TECH,
      sameAs: SOCIAL_LINKS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "es-MX",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${nunito.className} ${greatVibes.variable}`}
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        <JsonLd data={organizationLd} />
        <LanguageProvider>
          <AmbientBackground />
          <LanguageToggle />
          <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
            {children}
          </div>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
