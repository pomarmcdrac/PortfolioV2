"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import CaseStudies from "@/components/sections/CaseStudies";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CtaBand from "@/components/sections/CtaBand";
import ContactCTA from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <main style={{ maxWidth: "100%", overflowX: "hidden" }}>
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

        {/* Contacto */}
        <div id="contact" style={{ marginTop: "2rem" }}>
          <ContactCTA />
        </div>
      </div>
    </main>
  );
}
