"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  CheckCircle2,
  FileText,
  CalendarDays,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./HeroMockup.module.css";

// Ilustración (no datos reales): muestra el tipo de flujos que automatizamos.
export default function HeroMockup() {
  const { t } = useLanguage();
  const m = t.hero.mock;

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.glow} />

      <motion.div
        className={styles.window}
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className={styles.titlebar}>
          <span />
          <span />
          <span />
          <p>{m.app}</p>
        </div>

        <div className={styles.stats}>
          <div>
            <TrendingUp size={16} />
            <small>{m.sales}</small>
            <strong>
              <span className={styles.bar} style={{ width: "78%" }} />
            </strong>
          </div>
          <div>
            <Wallet size={16} />
            <small>{m.pending}</small>
            <strong>
              <span className={styles.bar} style={{ width: "34%" }} />
            </strong>
          </div>
        </div>

        <div className={styles.chart}>
          {[38, 52, 45, 70, 62, 84, 96].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.07 }}
            />
          ))}
        </div>

        <div className={styles.row}>
          <CalendarDays size={16} />
          <span>{m.today}</span>
          <b>09:00 · 11:30 · 16:00</b>
        </div>
      </motion.div>

      <motion.div
        className={`${styles.toast} ${styles.toastA}`}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        <span className={styles.wa}>
          <MessageCircle size={16} />
        </span>
        <div>
          <strong>{m.incoming}</strong>
          <small>{m.incomingDetail}</small>
        </div>
      </motion.div>

      <motion.div
        className={`${styles.toast} ${styles.toastB}`}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 1.6 }}
      >
        <span className={styles.ok}>
          <CheckCircle2 size={16} />
        </span>
        <strong>{m.created}</strong>
      </motion.div>

      <motion.div
        className={`${styles.toast} ${styles.toastC}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 2.1 }}
      >
        <span className={styles.pdf}>
          <FileText size={16} />
        </span>
        <strong>{m.quote}</strong>
      </motion.div>
    </div>
  );
}
