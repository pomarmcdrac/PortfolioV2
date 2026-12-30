"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Calendar,
  Code,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./admin.module.css";

const NAV_ITEMS = [
  { id: "schedule", path: "/admin/schedule", icon: Calendar },
  { id: "projects", path: "/admin/projects", icon: LayoutDashboard },
  { id: "experience", path: "/admin/experience", icon: Briefcase },
  { id: "skills", path: "/admin/skills", icon: Code },
  { id: "blog", path: "/admin/blog", icon: FileText },
  { id: "about", path: "/admin/about", icon: User },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const es = language === "ES";
  const nav = t.admin.nav;

  if (pathname === "/admin") return <>{children}</>;

  const logout = () => {
    localStorage.removeItem("auth_token");
    router.push("/admin");
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.bar}>
          <Link href="/" className={styles.brand} translate="no">
            <img src="/home/dragon-marca.webp" alt="" width={46} height={38} />
            McDrac
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            aria-label={menuOpen ? nav.close : nav.open}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        <div id="admin-menu" className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}>
          <nav className={styles.nav} aria-label={nav.label}>
            {NAV_ITEMS.map(({ id, path, icon: Icon }) => (
              <Link
                key={id}
                href={path}
                aria-current={pathname === path ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={20} aria-hidden="true" />
                {nav[id]}
              </Link>
            ))}
          </nav>
          <div className={styles.session}>
            <button type="button" onClick={() => setLanguage(es ? "EN" : "ES")}>
              {es ? "English" : "Español"}
            </button>
            <button type="button" onClick={logout}>
              <LogOut size={20} aria-hidden="true" />
              {nav.logout}
            </button>
          </div>
        </div>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
