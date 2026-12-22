import SiteShell from "./SiteShell";
import styles from "./site.module.css";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <div className={styles.legalHead}>
        <h1>{title}</h1>
        <p>{updated}</p>
      </div>
      <div className={styles.legalBody}>
        <div>{children}</div>
      </div>
    </SiteShell>
  );
}
