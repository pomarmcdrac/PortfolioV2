import type { Metadata } from "next";
import { Nunito, Great_Vibes } from "next/font/google";
import "./globals.css";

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
  title: "McDrac | Software a la medida para tu negocio – Omar Morales",
  description:
    "Desarrollo de apps móviles, sistemas web, cotizadores, tiendas en línea y automatizaciones para negocios en México. Agenda una llamada de diagnóstico sin costo.",
  keywords: [
    "desarrollo de software a la medida",
    "desarrollador freelance México",
    "apps móviles Flutter",
    "sistemas web Next.js",
    "cotizador en línea",
    "tienda en línea",
  ],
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
  icons: {
    icon: "/logo.png",
    apple: "/apple-icon.png",
  },
};

import Footer from "@/components/layout/Footer";
import AmbientBackground from "@/components/ui/AmbientBackground";
import LanguageToggle from "@/components/ui/LanguageToggle";
import { LanguageProvider } from "@/context/LanguageContext";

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
        <LanguageProvider>
          <AmbientBackground />
          <LanguageToggle />
          <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
            {children}
          </div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
