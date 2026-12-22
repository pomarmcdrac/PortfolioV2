"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/components/home/home.module.css";

export default function SiteFooter() {
  const { language } = useLanguage();
  const es = language === "ES";

  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} Omar Morales, McDrac</span>
      <div>
        <a href="https://github.com/pomarmcdrac" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/omaramorales" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link>
        <Link href="/terms">{es ? "Condiciones" : "Terms"}</Link>
      </div>
    </footer>
  );
}
