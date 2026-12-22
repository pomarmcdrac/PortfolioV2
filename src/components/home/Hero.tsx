"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { WHATSAPP_URL } from "@/lib/site";
import styles from "./home.module.css";

const LINKS = [
  { href: "#cases", key: "cases" },
  { href: "#services", key: "services" },
  { href: "#process", key: "process" },
  { href: "#contact", key: "contact" },
] as const;

// Barra de navegación y portada. El dragón va en tres capas (dos alas y
// cuerpo) para que las alas se abran al cargar la página.
export default function Hero() {
  const { t, language, setLanguage } = useLanguage();
  const h = t.home.hero;
  const es = language === "ES";

  return (
    <div id="top" className={styles.hero}>
      <header className={styles.nav}>
        <a href="#top" className={styles.brand} translate="no">
          <img src="/home/dragon-marca.webp" alt="" width={46} height={38} />
          McDrac
        </a>
        <nav className={styles.navLinks} aria-label={es ? "Principal" : "Main"}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {t.nav[l.key]}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.lang}
            onClick={() => setLanguage(es ? "EN" : "ES")}
            aria-label={es ? "EN: ver el sitio en inglés" : "ES: view the site in Spanish"}
          >
            {es ? "EN" : "ES"}
          </button>
          <Link href="/booking" className={`${styles.btn} ${styles.btnSmall} ${styles.sky}`}>
            {t.nav.cta}
          </Link>
        </div>
      </header>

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
