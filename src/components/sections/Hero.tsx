"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, CheckCircle2, ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import HeroShowcase from "./HeroShowcase";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className={styles.hero}>
      <motion.div
        className={styles.copy}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <span className={styles.badge}>
          <span className={styles.pulse} />
          {t.hero.available}
        </span>

        <span className={styles.eyebrow}>{t.hero.eyebrow}</span>

        <h1 className={styles.title}>
          {t.hero.title}{" "}
          <span className={styles.highlight}>{t.hero.titleHighlight}</span>
        </h1>

        <p className={styles.description}>{t.hero.description}</p>

        <div className={styles.ctas}>
          <Link href="/booking" className={styles.primary}>
            <CalendarCheck size={18} /> {t.hero.ctaMeet}
          </Link>
          <a href="#cases" className={styles.secondary}>
            {t.hero.ctaProject} <ArrowDown size={16} />
          </a>
        </div>

        <ul className={styles.trust}>
          {t.hero.trust.map((item) => (
            <li key={item}>
              <CheckCircle2 size={17} />
              {item}
            </li>
          ))}
        </ul>

        <p className={styles.signature}>{t.hero.subtitle}</p>
      </motion.div>

      <div className={styles.visual}>
        <HeroShowcase />
      </div>
    </section>
  );
}
