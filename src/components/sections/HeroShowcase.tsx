"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QuoterMock, WeddingMock, NutriMock } from "./CaseStudies";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./HeroShowcase.module.css";

// Vitrina del hero: rota entre los productos que están en producción.
const SLIDES = [
  { key: "quoter", accent: "56, 189, 248", Mock: QuoterMock },
  { key: "wedding", accent: "244, 114, 182", Mock: WeddingMock },
  { key: "nutrichips", accent: "52, 211, 153", Mock: NutriMock },
] as const;

export default function HeroShowcase() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      4500,
    );
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[index];
  const { Mock } = slide;

  return (
    <div
      className={styles.wrap}
      style={{ ["--accent" as string]: slide.accent }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.stage}>
        <div className={styles.glow} />
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.key}
            className={styles.slide}
            initial={{ opacity: 0, y: 30, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.96, rotate: 2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            aria-hidden="true"
          >
            <Mock />
          </motion.div>
        </AnimatePresence>
        <span className={styles.live}>
          <span className={styles.dot} /> {t.hero.liveBadge}
        </span>
      </div>

      <div className={styles.tabs} role="tablist">
        {SLIDES.map((s, i) => (
          <button
            key={s.key}
            role="tab"
            aria-selected={i === index}
            className={`${styles.tab} ${i === index ? styles.active : ""}`}
            style={{ ["--tab" as string]: s.accent }}
            onClick={() => setIndex(i)}
          >
            {t.cases.items[s.key].title}
            {i === index && !paused && (
              <motion.span
                key={`bar-${index}`}
                className={styles.progress}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.5, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
