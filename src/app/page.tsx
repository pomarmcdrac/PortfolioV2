import type { Metadata } from "next";
import { Archivo, Red_Hat_Display } from "next/font/google";
import Hero from "@/components/home/Hero";
import QuoterDemo from "@/components/home/QuoterDemo";
import MoreProjects from "@/components/home/MoreProjects";
import { Services, Process, PriceAndAbout, Faq } from "@/components/home/Offer";
import Contact from "@/components/home/Contact";
import styles from "@/components/home/home.module.css";
import JsonLd from "@/components/seo/JsonLd";
import { FAQ_ES, PRODUCTS, SITE_URL } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], display: "swap" });

// Titulares de la home (ver --font-display en home.module.css).
const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Preguntas frecuentes y productos propios como datos estructurados:
// así pueden mostrarse como respuesta directa en Google y en buscadores con IA.
const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      inLanguage: "es-MX",
      mainEntity: FAQ_ES.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    ...PRODUCTS.map((p) => ({
      "@type": "SoftwareApplication",
      name: p.name,
      url: p.url,
      applicationCategory: p.category,
      operatingSystem: "Web",
      description: p.description,
      creator: { "@id": `${SITE_URL}/#business` },
    })),
  ],
};

export default function Home() {
  return (
    <main className={`${archivo.className} ${redHatDisplay.variable} ${styles.page}`}>
      <JsonLd data={homeLd} />
      <Hero />
      <QuoterDemo />
      <MoreProjects />
      <Services />
      <Process />
      <PriceAndAbout />
      <Faq />
      <Contact />
    </main>
  );
}
