/* eslint-disable @next/next/no-img-element */
import styles from "./site.module.css";

// Mensaje a página completa: reserva enviada, error, confirmación o 404.
export default function StatusView({
  title,
  text,
  busy = false,
  children,
}: {
  title: string;
  text: string;
  busy?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={styles.status} role="status" aria-busy={busy}>
      <div className={styles.statusCopy}>
        <h1>{title}</h1>
        <p>{text}</p>
        {busy && <span className={styles.loader} aria-hidden="true" />}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
      <div className={styles.statusDragon} aria-hidden="true">
        <img src="/home/dragon-ala-izq.webp" alt="" width={824} height={684} />
        <img src="/home/dragon-ala-der.webp" alt="" width={824} height={684} />
        <img src="/home/dragon-cuerpo.webp" alt="" width={824} height={684} />
      </div>
    </section>
  );
}
