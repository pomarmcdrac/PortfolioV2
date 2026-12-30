"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import home from "@/components/home/home.module.css";
import SiteShell from "@/components/site/SiteShell";
import StatusView from "@/components/site/StatusView";
import { useLanguage } from "@/context/LanguageContext";
import { getAvailableSlots, getScheduleConfig } from "@/lib/api";
import { supabase } from "@/lib/supabaseClient";
import MonthCalendar, { toISODate } from "./MonthCalendar";
import styles from "./booking.module.css";

const STORAGE_KEY = "mcdrac_booking_state";
const EMPTY_FORM = { name: "", email: "", phone: "", message: "" };

const TOPICS = [
  { id: "project", minutes: 30 },
  { id: "mentorship", minutes: 45 },
  { id: "consultation", minutes: 15 },
] as const;

type Topic = (typeof TOPICS)[number];
type Step = "topic" | "date" | "details" | "sent" | "failed";

interface ScheduleConfig {
  workDays: number[];
  blockedDates: string[];
  breaks: { start: string; end: string }[];
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// 10 dígitos, o 13 caracteres con lada internacional (+52 y 10 dígitos).
const isValidPhone = (phone: string) => {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.length === 10 || (cleaned.startsWith("+") && cleaned.length === 13);
};

const profileOf = (session: Session) => ({
  name: session.user.user_metadata.full_name || session.user.user_metadata.name || "",
  email: session.user.email || "",
});

async function loadSlots(date: string): Promise<string[]> {
  const [slots, config]: [string[], ScheduleConfig] = await Promise.all([
    getAvailableSlots(date),
    getScheduleConfig(),
  ]);
  if (config.blockedDates.includes(date)) return [];

  const now = new Date();
  const isToday = date === toISODate(now);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return slots.filter((slot) => {
    const minutes = toMinutes(slot);
    if (isToday && minutes <= currentMinutes) return false;
    return !config.breaks.some(
      (b) => minutes >= toMinutes(b.start) && minutes < toMinutes(b.end),
    );
  });
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.47h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.91c1.7-1.56 2.69-3.86 2.69-6.6z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.2l-2.91-2.26a5.6 5.6 0 0 1-8.1-2.92H.9v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.95 10.62A5.4 5.4 0 0 1 3.6 9c0-.56.1-1.11.35-1.62V5.05H.9a9 9 0 0 0 0 7.9l3.05-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35L15 2.1A9 9 0 0 0 .9 5.05l3.05 2.33A5.4 5.4 0 0 1 9 3.58z" />
    </svg>
  );
}

export default function BookingPage() {
  const { t, language } = useLanguage();
  const b = t.booking;
  const locale = language === "ES" ? "es-MX" : "en-US";

  const [step, setStep] = useState<Step>("topic");
  const [topic, setTopic] = useState<Topic | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  // Horarios junto con su fecha: si no coincide con la elegida, siguen cargando.
  const [slots, setSlots] = useState<{ date: string; times: string[] }>({ date: "", times: [] });
  const [config, setConfig] = useState<ScheduleConfig | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Siempre se empieza por el tema; del intento anterior solo se recupera lo
  // que la persona escribió. Nombre y correo salen de su cuenta de Google.
  useEffect(() => {
    let saved = EMPTY_FORM;
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (stored?.form) saved = { ...EMPTY_FORM, ...stored.form };
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setForm(data.session ? { ...saved, ...profileOf(data.session) } : saved);
      setAuthLoading(false);
    });
    getScheduleConfig().then(setConfig);

    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      if (next) setForm((prev) => ({ ...prev, ...profileOf(next) }));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!authLoading && step !== "sent") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ form }));
    }
  }, [authLoading, form, step]);

  useEffect(() => {
    if (!date) return;
    let current = true;
    loadSlots(date)
      .catch(() => [])
      .then((times) => {
        if (current) setSlots({ date, times });
      });
    return () => {
      current = false;
    };
  }, [date]);

  const goTo = (next: Step) => {
    setStep(next);
    // Lleva el foco (y la vista, en celular) al inicio del paso nuevo.
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const signIn = async () => {
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/booking` },
    });
    if (error) {
      console.error("Error signing in with Google:", error);
      setSigningIn(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setForm(EMPTY_FORM);
    setPhoneTouched(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(form.phone)) {
      setPhoneTouched(true);
      document.getElementById("booking-phone")?.focus();
      return;
    }
    if (!session || !topic) return;

    setSubmitting(true);
    try {
      const end = new Date(new Date(`${date}T${time}`).getTime() + topic.minutes * 60000);
      const endTime = `${toISODate(end)}T${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}:00`;
      const [firstName, ...rest] = form.name.trim().split(" ");

      const response = await fetch("/api/booking/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(" ") || ".",
          email: form.email.trim(),
          startTime: `${date}T${time}:00`,
          endTime,
          description: form.message,
          phone: form.phone,
          topic: b.topics[topic.id],
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error);
      localStorage.removeItem(STORAGE_KEY);
      setStep("sent");
    } catch (error) {
      console.error("Error creating booking:", error);
      setStep("failed");
    } finally {
      setSubmitting(false);
      window.scrollTo(0, 0);
    }
  };

  if (step === "sent" || step === "failed") {
    const sent = step === "sent";
    return (
      <SiteShell showCta={false}>
        <StatusView
          title={sent ? b.success.title : b.error.title}
          text={sent ? b.success.message : b.error.message}
        >
          {!sent && (
            <button
              type="button"
              className={`${home.btn} ${home.sky}`}
              onClick={() => goTo("details")}
            >
              {b.error.back}
            </button>
          )}
          <Link href="/" className={`${home.btn} ${sent ? home.sky : home.steel}`}>
            {sent ? b.success.back : b.error.home}
          </Link>
        </StatusView>
      </SiteShell>
    );
  }

  const longDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "";
  const loadingSlots = date !== slots.date;
  const phoneError = phoneTouched && !isValidPhone(form.phone);
  const stepNumber = { topic: 1, date: 2, details: 3 }[step];
  const minutes = (n: number) => `${n} ${b.summary.minutes}`;

  const back = (to: Step) => (
    <button type="button" className={`${home.btn} ${styles.back}`} onClick={() => goTo(to)}>
      {b.form.back}
    </button>
  );

  return (
    <SiteShell showCta={false}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h1>{b.title}</h1>
          <p>{b.subtitle}</p>
          {session && (
            <dl className={styles.summary}>
              <div className={topic ? undefined : styles.pending}>
                <dt>{b.summary.topic}</dt>
                <dd>
                  {topic ? `${b.topics[topic.id]}, ${minutes(topic.minutes)}` : b.summary.pending}
                </dd>
              </div>
              <div className={date ? undefined : styles.pending}>
                <dt>{b.summary.date}</dt>
                <dd>{longDate || b.summary.pending}</dd>
              </div>
              <div className={time ? undefined : styles.pending}>
                <dt>{b.summary.time}</dt>
                <dd>{time ? `${time}, ${b.summary.timezone}` : b.summary.pending}</dd>
              </div>
            </dl>
          )}
        </div>

        <div className={styles.panel} aria-busy={authLoading}>
          {authLoading ? (
            <p className={styles.loading}>{b.form.loading}</p>
          ) : !session ? (
            <div className={styles.step}>
              <h2>{b.verify.title}</h2>
              <p>{b.verify.text}</p>
              <button
                type="button"
                className={`${home.btn} ${styles.google}`}
                onClick={signIn}
                disabled={signingIn}
              >
                {signingIn ? <span className={home.spinner} aria-hidden="true" /> : <GoogleIcon />}
                {b.verify.button}
              </button>
            </div>
          ) : (
            <>
              <p className={styles.progress}>
                {b.summary.step.replace("{n}", String(stepNumber))}
              </p>

              {step === "topic" && (
                <div className={styles.step}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    {b.steps.topic}
                  </h2>
                  <div className={styles.topics}>
                    {TOPICS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={topic?.id === item.id}
                        onClick={() => setTopic(item)}
                      >
                        <strong>{b.topics[item.id]}</strong>
                        <span className={styles.duration}>{minutes(item.minutes)}</span>
                        <span>{b.topics[`${item.id}Desc`]}</span>
                      </button>
                    ))}
                  </div>
                  <div className={styles.stepActions}>
                    <button
                      type="button"
                      className={`${home.btn} ${home.navy}`}
                      disabled={!topic}
                      onClick={() => goTo("date")}
                    >
                      {b.form.next}
                    </button>
                  </div>
                </div>
              )}

              {step === "date" && (
                <div className={styles.step}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    {b.steps.date}
                  </h2>
                  <MonthCalendar
                    value={date}
                    onSelect={(next) => {
                      setDate(next);
                      setTime("");
                    }}
                    locale={locale}
                    labels={b.calendar}
                    isAvailable={(d) =>
                      !config ||
                      (config.workDays.includes(d.getDay()) &&
                        !config.blockedDates.includes(toISODate(d)))
                    }
                  />
                  <div className={styles.slots} aria-live="polite" aria-busy={loadingSlots}>
                    <h3>{date ? `${b.steps.time}, ${longDate}` : b.steps.time}</h3>
                    {!date ? (
                      <p>{b.slots.pickDate}</p>
                    ) : loadingSlots ? (
                      <p>{b.slots.loading}</p>
                    ) : slots.times.length === 0 ? (
                      <p>{b.slots.empty}</p>
                    ) : (
                      <>
                        <div className={styles.slotGrid}>
                          {slots.times.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={time === slot}
                              onClick={() => setTime(slot)}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        <p className={styles.small}>{b.slots.timezone}</p>
                      </>
                    )}
                  </div>
                  <div className={styles.stepActions}>
                    {back("topic")}
                    <button
                      type="button"
                      className={`${home.btn} ${home.navy}`}
                      disabled={!time}
                      onClick={() => goTo("details")}
                    >
                      {b.form.continue}
                    </button>
                  </div>
                </div>
              )}

              {step === "details" && (
                <form className={styles.step} onSubmit={submit} noValidate>
                  <h2 ref={headingRef} tabIndex={-1}>
                    {b.steps.details}
                  </h2>
                  <div className={styles.account}>
                    {session.user.user_metadata.avatar_url && (
                      <img
                        src={session.user.user_metadata.avatar_url}
                        alt=""
                        width={44}
                        height={44}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div>
                      <strong>{form.name}</strong>
                      <span>{form.email}</span>
                    </div>
                    <button type="button" onClick={signOut}>
                      {b.verify.change}
                    </button>
                  </div>
                  <div className={home.field}>
                    <label htmlFor="booking-phone">{b.form.phone}</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={13}
                      placeholder={b.form.placeholderPhone}
                      value={form.phone}
                      aria-invalid={phoneError}
                      aria-describedby={phoneError ? "booking-phone-error" : undefined}
                      onBlur={() => setPhoneTouched(form.phone !== "")}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value.replace(/[^\d+]/g, "") })
                      }
                    />
                    {phoneError && <span id="booking-phone-error">{b.form.phoneError}</span>}
                  </div>
                  <div className={home.field}>
                    <label htmlFor="booking-message">{b.form.message}</label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      maxLength={400}
                      placeholder={b.form.placeholderMessage}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <div className={styles.stepActions}>
                    {back("date")}
                    <button
                      type="submit"
                      className={`${home.btn} ${home.navy}`}
                      disabled={submitting}
                      aria-busy={submitting}
                    >
                      {submitting && <span className={home.spinner} aria-hidden="true" />}
                      {b.form.submit}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </SiteShell>
  );
}
