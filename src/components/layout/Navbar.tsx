"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#cases", label: t.nav.cases },
    { href: "#services", label: t.nav.services },
    { href: "#process", label: t.nav.process },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dragon.png" alt="" width={36} height={36} />
          <span>McDrac</span>
        </a>

        <nav className={styles.links}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.lang}
            onClick={() => setLanguage(language === "ES" ? "EN" : "ES")}
            aria-label="Cambiar idioma / Change language"
          >
            <Globe size={15} /> {language}
          </button>
          <Link href="/booking" className={styles.cta}>
            <CalendarCheck size={16} />
            <span>{t.nav.cta}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
