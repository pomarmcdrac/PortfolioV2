"use client";

import Link from "next/link";
import home from "@/components/home/home.module.css";
import SiteShell from "@/components/site/SiteShell";
import StatusView from "@/components/site/StatusView";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <SiteShell>
      <StatusView title={t.notFound.title} text={t.notFound.text}>
        <Link href="/" className={`${home.btn} ${home.sky}`}>
          {t.notFound.back}
        </Link>
      </StatusView>
    </SiteShell>
  );
}
