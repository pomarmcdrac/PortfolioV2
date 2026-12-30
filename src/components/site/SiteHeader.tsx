"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/components/home/home.module.css";

const LINKS = ["cases", "services", "process", "contact"] as const;

// Barra de navegación del sitio público.
export default function SiteHeader({ showCta = true }: { showCta?: boolean }) {
  const { t, language, setLanguage } = useLanguage();
  const es = language === "ES";

  return (
    <header className={styles.nav}>
      <Link href="/" className={styles.brand} translate="no">
        <img src="/home/dragon-marca.webp" alt="" width={46} height={38} />
        McDrac
      </Link>
      <nav className={styles.navLinks} aria-label={es ? "Principal" : "Main"}>
        {LINKS.map((id) => (
          <Link key={id} href={`/#${id}`}>
            {t.nav[id]}
          </Link>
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
        {showCta && (
          <Link href="/booking" className={`${styles.btn} ${styles.btnSmall} ${styles.sky}`}>
            {t.nav.cta}
          </Link>
        )}
      </div>
    </header>
  );
}
