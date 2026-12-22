import { siteFonts } from "@/lib/fonts";
import home from "@/components/home/home.module.css";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import styles from "./site.module.css";

// Marco de las páginas internas: barra, contenido y pie con el estilo de la home.
export default function SiteShell({
  children,
  showCta,
}: {
  children: React.ReactNode;
  showCta?: boolean;
}) {
  return (
    <div className={`${siteFonts} ${home.page} ${styles.shell}`}>
      <SiteHeader showCta={showCta} />
      <main className={styles.main}>{children}</main>
      <SiteFooter />
    </div>
  );
}
