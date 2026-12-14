"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="process" style={{ paddingTop: "6rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span
          style={{
            display: "inline-block",
            color: "var(--color-secondary)",
            fontWeight: 800,
            fontSize: "0.85rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          {p.eyebrow}
        </span>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)" }}>{p.title}</h2>
      </div>

      <ol
        style={{
          listStyle: "none",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {p.steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            style={{
              padding: "1.75rem",
              borderRadius: "18px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                color: "#000",
                background:
                  "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                marginBottom: "1rem",
              }}
            >
              {i + 1}
            </span>
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem" }}>
              {step.title}
            </h3>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
              {step.desc}
            </p>
          </motion.li>
        ))}
      </ol>

      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "3rem" }}
      >
        <Link
          href="/booking"
          style={{
            padding: "1rem 2.2rem",
            background: "white",
            color: "black",
            borderRadius: "99px",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            boxShadow: "0 10px 20px -5px rgba(255,255,255,0.2)",
          }}
        >
          <CalendarCheck size={18} /> {p.cta}
        </Link>
      </div>
    </section>
  );
}
