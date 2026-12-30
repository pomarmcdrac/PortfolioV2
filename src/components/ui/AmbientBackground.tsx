"use client";

import { usePathname } from "next/navigation";
import styles from "./AmbientBackground.module.css";

// Fondo del panel admin; el sitio público tiene sus propios fondos.
export default function AmbientBackground() {
  if (!usePathname()?.startsWith("/admin")) return null;
  return (
    <div className={styles.backgroundContainer}>
      <div className={`${styles.orb} ${styles.orb1}`} />
    </div>
  );
}
