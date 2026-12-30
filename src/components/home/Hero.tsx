"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { WHATSAPP_URL } from "@/lib/site";
import SiteHeader from "@/components/site/SiteHeader";
import styles from "./home.module.css";

// Portada. El dragón va en tres capas (dos alas y
// cuerpo) para que las alas se abran al cargar la página.
export default function Hero() {
  const { t } = useLanguage();
  const h = t.home.hero;

  return (
    <div id="top" className={styles.hero}>
      <SiteHeader />

      <section className={styles.heroBody}>
        <div className={styles.heroCopy}>
          <h1>{h.title}</h1>
          <p>{h.desc}</p>
          <div className={styles.actions}>
            <Link href="/booking" className={`${styles.btn} ${styles.sky}`}>
              {h.cta}
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.steel}`}
            >
              {h.whatsapp}
            </a>
          </div>
        </div>
        <div className={styles.dragon} role="img" aria-label={h.dragonAlt}>
          <img src="/home/dragon-ala-izq.webp" alt="" width={824} height={684} className={styles.wingLeft} />
          <img src="/home/dragon-ala-der.webp" alt="" width={824} height={684} className={styles.wingRight} />
          <img src="/home/dragon-cuerpo.webp" alt="" width={824} height={684} fetchPriority="high" />
        </div>
      </section>
    </div>
  );
}
