import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import CaseStudies from "@/components/sections/CaseStudies";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CtaBand from "@/components/sections/CtaBand";
import ContactCTA from "@/components/sections/ContactCTA";
import Faq from "@/components/sections/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { FAQ_ES, PRODUCTS, SITE_URL } from "@/lib/site";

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
    <main style={{ maxWidth: "100%", overflowX: "hidden" }}>
      <JsonLd data={homeLd} />
      <Navbar />
      <Hero />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem 4rem",
        }}
      >
        {/* Productos en producción */}
        <CaseStudies />

        {/* Servicios */}
        <Services />

        {/* Proceso de trabajo */}
        <Process />

        {/* Banda de llamada a la acción */}
        <CtaBand />

        {/* Preguntas frecuentes */}
        <Faq />

        {/* Contacto */}
        <div id="contact" style={{ marginTop: "2rem" }}>
          <ContactCTA />
        </div>
      </div>
    </main>
  );
}
