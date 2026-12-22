"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./home.module.css";

const QUANTITIES = [3, 2];

export default function MoreProjects() {
  const { t } = useLanguage();
  const w = t.home.wedding;
  const n = t.home.nutrichips;
  const [open, setOpen] = useState(false);

  return (
    <section aria-label={t.home.moreProjects} className={`${styles.wrap} ${styles.projects}`}>
      <article className={`${styles.panel} ${styles.wedding}`}>
        <h2>{w.title}</h2>
        <p>{w.desc}</p>
        {/* Capturas reales de boda.mcdrac.com/demo/familia-ejemplo */}
        <button
          type="button"
          className={styles.phone}
          aria-label={open ? w.closeEnvelope : w.openEnvelope}
          onClick={() => setOpen(!open)}
        >
          <img src="/home/boda-invitacion.webp" alt="" width={780} height={1248} loading="lazy" />
          <img
            src="/home/boda-sobre.webp"
            alt=""
            width={780}
            height={1248}
            loading="lazy"
            className={open ? styles.envelopeOpen : undefined}
          />
        </button>
        <p className={styles.hint}>{open ? w.hintOpen : w.hintClosed}</p>
        <a
          href="https://boda.mcdrac.com/demo/familia-ejemplo"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.panelLink}
        >
          {w.demo}
        </a>
      </article>

      <article className={`${styles.panel} ${styles.nutri}`}>
        <h2>{n.title}</h2>
        <p>{n.desc}</p>
        <div className={styles.flow}>
          <div className={styles.bubble}>
            {n.message.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <svg aria-hidden="true" viewBox="0 0 200 70" className={styles.arrow}>
            <path d="M10 8c60 0 130 6 150 48" />
            <path d="M144 44l17 15 11-20" />
          </svg>
          <div className={styles.ticket}>
            <div className={styles.line}>
              <strong translate="no">NutriChips</strong>
              <span>{n.ticket}</span>
            </div>
            {n.items.map((item, i) => (
              <div key={item} className={styles.line}>
                <span>{item}</span>
                <span>{QUANTITIES[i]}</span>
              </div>
            ))}
            <div className={`${styles.line} ${styles.ticketTotal}`}>
              <span>{n.pieces}</span>
              <span>{QUANTITIES.reduce((a, b) => a + b, 0)}</span>
            </div>
          </div>
        </div>
        <p className={styles.hint}>{n.note}</p>
      </article>
    </section>
  );
}
