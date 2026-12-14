"use client";

import { useState } from "react";
import {
  projects as staticProjects,
  ProjectCategory,
  Project,
} from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import TechMarquee from "@/components/sections/TechMarquee";
import { getProjects } from "@/lib/api";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Services from "@/components/sections/Services";
import ContactCTA from "@/components/sections/ContactCTA";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import CtaBand from "@/components/sections/CtaBand";
import CaseStudies from "@/components/sections/CaseStudies";
import Process from "@/components/sections/Process";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect } from "react";

export default function Home() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isApiOffline, setIsApiOffline] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const projects = await getProjects(language);
        setProjectsList(projects);
        setIsApiOffline(false);
      } catch (error) {
        console.warn("API Projects Error: usando datos estáticos.", error);
        setProjectsList(staticProjects);
        setIsApiOffline(true);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [language]);

  const categories: (ProjectCategory | "All")[] = [
    "All",
    "Full Stack",
    "Mobile",
    "Frontend",
    "Backend",
    "IoT & Domótica",
  ];

  const filteredProjects = projectsList.filter((project) =>
    filter === "All" ? true : project.category === filter,
  );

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
        {/* Casos reales (proyectos activos) */}
        <CaseStudies />

        {/* Services Section */}
        <Services />

        {/* Proceso de trabajo */}
        <Process />

      </div>

      {/* Marquee Section */}
      <div style={{ margin: "6rem 0 0" }}>
        <TechMarquee />
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem 4rem",
        }}
      >
        {/* Projects Grid Section */}
        <section id="projects" style={{ paddingTop: "8rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontSize: "2.5rem",
                marginBottom: "3rem",
                textAlign: "center",
              }}
            >
              {t.sections.projectsTitle}
            </h2>

            {/* Filters */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                marginBottom: "3rem",
                flexWrap: "wrap",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  style={{
                    padding: "0.6rem 1.5rem",
                    borderRadius: "99px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "0.95rem",
                    transition: "all 0.3s ease",
                    background:
                      filter === cat
                        ? "var(--color-primary)"
                        : "var(--color-surface)",
                    color: filter === cat ? "white" : "var(--color-foreground)",
                    boxShadow:
                      filter === cat
                        ? "0 4px 15px -3px var(--color-primary-glow)"
                        : "none",
                  }}
                >
                  {t.sections.categories[cat] || cat}
                </button>
              ))}
            </div>

            <motion.div
              layout
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "2.5rem",
                marginTop: "2rem",
              }}
            >
              <AnimatePresence>
                {filteredProjects.length > 0
                  ? filteredProjects.map((project) => (
                      <motion.div
                        layout
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{
                          opacity: 0,
                          scale: 0.9,
                          transition: { duration: 0.2 },
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <ProjectCard project={project} />
                      </motion.div>
                    ))
                  : !loading && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                          gridColumn: "1 / -1",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "1.5rem",
                          padding: "6rem 2rem",
                          background: "rgba(255, 255, 255, 0.03)",
                          borderRadius: "24px",
                          border: "1px dashed rgba(255, 255, 255, 0.1)",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            width: "64px",
                            height: "64px",
                            borderRadius: "50%",
                            background: "rgba(0, 242, 255, 0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#00f2ff",
                            marginBottom: "0.5rem",
                          }}
                        >
                          <Rocket size={32} />
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: "1.2rem",
                              color: "white",
                              marginBottom: "0.5rem",
                            }}
                          >
                            {t.sections.noProjects}
                          </h3>
                          <p style={{ color: "rgba(255,255,255,0.5)" }}>
                            {isApiOffline
                              ? t.sections.syncingBackup
                              : t.sections.newSolutions}
                          </p>
                        </div>
                      </motion.div>
                    )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </section>

        {/* Banda de llamada a la acción */}
        <CtaBand />

        {/* Experience Section */}
        <section style={{ marginTop: "8rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "3rem",
              textAlign: "center",
            }}
          >
            {t.sections.experienceTitle}
          </h2>
          <ExperienceTimeline />
        </section>

        {/* Contact CTA */}
        <div id="contact" style={{ marginTop: "4rem" }}>
          <ContactCTA />
        </div>
      </div>
    </main>
  );
}
