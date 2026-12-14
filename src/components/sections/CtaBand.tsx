"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CtaBand() {
  const { t } = useLanguage();

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        marginTop: "7rem",
        borderRadius: "28px",
        padding: "clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)",
        background:
          "radial-gradient(circle at 15% 20%, rgba(0,224,255,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(56,189,248,0.4), transparent 50%), linear-gradient(135deg, #0b2a4a, #071a33)",
        border: "1px solid rgba(56,189,248,0.35)",
        boxShadow: "0 40px 100px -40px rgba(56,189,248,0.5)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          lineHeight: 1.15,
          maxWidth: "820px",
          margin: "0 auto 1rem",
        }}
      >
        {t.ctaBand.title}
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.8)",
          fontSize: "1.15rem",
          maxWidth: "640px",
          margin: "0 auto 2rem",
        }}
      >
        {t.ctaBand.desc}
      </p>
      <Link
        href="/booking"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.6rem",
          padding: "1.1rem 2.4rem",
          borderRadius: "99px",
          background: "white",
          color: "#000",
          fontWeight: 800,
          fontSize: "1.05rem",
          boxShadow: "0 16px 40px -12px rgba(255,255,255,0.45)",
        }}
      >
        {t.ctaBand.cta} <ArrowRight size={18} />
      </Link>
    </motion.section>
  );
}
