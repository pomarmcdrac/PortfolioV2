"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lock,
  Target,
  Sparkles,
  Users,
  Calculator,
  Heart,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./CaseStudies.module.css";

type CaseKey = "quoter" | "wedding" | "nutrichips";

// Proyectos activos (desplegados en Vercel bajo *.mcdrac.com).
// Solo se enlazan los productos propios; los sistemas de clientes son privados.
const CASES: {
  key: CaseKey;
  liveUrl?: string;
  stack: string[];
  icon: LucideIcon;
  accent: string;
}[] = [
  {
    key: "quoter",
    liveUrl: "https://quoter.mcdrac.com",
    stack: ["Flutter Web", "Firebase", "PDF"],
    icon: Calculator,
    accent: "56, 189, 248",
  },
  {
    key: "wedding",
    liveUrl: "https://boda.mcdrac.com",
    stack: ["Next.js", "Supabase", "WhatsApp"],
    icon: Heart,
    accent: "244, 114, 182",
  },
  {
    key: "nutrichips",
    stack: ["Next.js", "Firebase", "WhatsApp API", "PWA"],
    icon: Truck,
    accent: "52, 211, 153",
  },
];

export default function CaseStudies() {
  const { t } = useLanguage();
  const c = t.cases;

  return (
    <section id="cases" className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <span className={styles.eyebrow}>{c.eyebrow}</span>
        <h2 className={styles.heading}>{c.title}</h2>
        <p className={styles.subtitle}>{c.subtitle}</p>
      </motion.div>

      <div className={styles.grid}>
        {CASES.map((item, index) => {
          const copy = c.items[item.key];
          const Icon = item.icon;
          return (
            <motion.article
              key={item.key}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              style={{ ["--accent" as string]: item.accent }}
            >
              <div className={styles.visual}>
                <span className={styles.visualIcon}>
                  <Icon size={30} />
                </span>
              </div>
              <div className={styles.cardTop}>
                <span className={styles.tag}>{copy.tag}</span>
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveLink}
                  >
                    {c.visit} <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className={styles.private}>
                    <Lock size={14} /> {c.private}
                  </span>
                )}
              </div>

              <h3 className={styles.title}>{copy.title}</h3>
              <p className={styles.audience}>
                <Users size={16} /> {copy.audience}
              </p>

              <div className={styles.block}>
                <span className={styles.label}>
                  <Target size={14} /> {c.problemLabel}
                </span>
                <p>{copy.problem}</p>
              </div>
              <div className={styles.block}>
                <span className={styles.label}>
                  <Sparkles size={14} /> {c.solutionLabel}
                </span>
                <p>{copy.solution}</p>
              </div>

              <div className={styles.footer}>
                <div className={styles.stack}>
                  {item.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <Link href="/booking" className={styles.cta}>
                  {c.cta}
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
