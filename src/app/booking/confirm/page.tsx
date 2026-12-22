"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import home from "@/components/home/home.module.css";
import SiteShell from "@/components/site/SiteShell";
import StatusView from "@/components/site/StatusView";
import { useLanguage } from "@/context/LanguageContext";
import { confirmBooking } from "@/lib/api";

function ConfirmContent() {
  const { t } = useLanguage();
  const c = t.booking.confirm;
  const token = useSearchParams().get("token");
  const [result, setResult] = useState<"loading" | "success" | "error">("loading");
  const status = token ? result : "error";

  useEffect(() => {
    if (!token) return;
    confirmBooking(token).then((ok) => setResult(ok ? "success" : "error"));
  }, [token]);

  if (status === "loading") {
    return <StatusView title={c.loading} text={c.loadingDesc} busy />;
  }

  const ok = status === "success";
  return (
    <StatusView title={ok ? c.success : c.error} text={ok ? c.successDesc : c.errorDesc}>
      {!ok && (
        <Link href="/booking" className={`${home.btn} ${home.sky}`}>
          {c.retry}
        </Link>
      )}
      <Link href="/" className={`${home.btn} ${ok ? home.sky : home.steel}`}>
        {c.back}
      </Link>
    </StatusView>
  );
}

export default function ConfirmBookingPage() {
  return (
    <SiteShell showCta={false}>
      <Suspense>
        <ConfirmContent />
      </Suspense>
    </SiteShell>
  );
}
