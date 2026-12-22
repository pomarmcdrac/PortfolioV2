"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useLanguage } from "@/context/LanguageContext";
import { sendEmail } from "@/lib/api";
import { PHONE, WHATSAPP_URL } from "@/lib/site";
import styles from "./home.module.css";

type FormData = { name: string; email: string; message: string };

// Letras de cualquier idioma (incluye acentos y ñ), espacios, puntos,
// apóstrofos y guiones: "José Muñoz", "Ma. Fernanda", "O'Connor".
const NAME_PATTERN = /^[\p{L}\p{M}\s.'’-]+$/u;
const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

function ContactForm() {
  const { t } = useLanguage();
  const c = t.home.contact;
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      await sendEmail({
        name: data.name.trim(),
        email: data.email.trim(),
        subject: c.subject,
        message: data.message.trim(),
      });
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={styles.form} role="status">
        <h3>{c.sentTitle}</h3>
        <p>{c.sentDesc}</p>
        <button
          type="button"
          className={`${styles.btn} ${styles.navy}`}
          onClick={() => setStatus("idle")}
        >
          {c.again}
        </button>
      </div>
    );
  }

  // Los mensajes se eligen al pintar para que sigan el idioma activo.
  const nameError =
    errors.name && (errors.name.type === "pattern" ? c.errors.nameInvalid : c.errors.name);
  const emailError =
    errors.email && (errors.email.type === "pattern" ? c.errors.emailInvalid : c.errors.email);
  const messageError = errors.message && c.errors.message;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>{c.formTitle}</h3>
      <div className={styles.field}>
        <label htmlFor="contact-name">{c.name}</label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          maxLength={100}
          aria-invalid={!!nameError}
          aria-describedby={nameError ? "contact-name-error" : undefined}
          {...register("name", {
            validate: { filled: (v) => v.trim().length >= 2 },
            pattern: NAME_PATTERN,
          })}
        />
        {nameError && <span id="contact-name-error">{nameError}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-email">{c.email}</label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          maxLength={100}
          aria-invalid={!!emailError}
          aria-describedby={emailError ? "contact-email-error" : undefined}
          {...register("email", {
            required: true,
            setValueAs: (v: string) => v.trim(),
            pattern: EMAIL_PATTERN,
          })}
        />
        {emailError && <span id="contact-email-error">{emailError}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-message">{c.message}</label>
        <textarea
          id="contact-message"
          rows={4}
          maxLength={2000}
          aria-invalid={!!messageError}
          aria-describedby={messageError ? "contact-message-error" : undefined}
          {...register("message", { validate: { length: (v) => v.trim().length >= 10 } })}
        />
        {messageError && <span id="contact-message-error">{messageError}</span>}
      </div>
      {status === "error" && (
        <p role="alert" className={styles.formError}>
          {c.failed}
        </p>
      )}
      <button
        type="submit"
        className={`${styles.btn} ${styles.navy}`}
        disabled={status === "loading"}
        aria-busy={status === "loading"}
      >
        {status === "loading" && <span className={styles.spinner} aria-hidden="true" />}
        {c.send}
      </button>
    </form>
  );
}

export default function Contact() {
  const { t, language } = useLanguage();
  const c = t.home.contact;
  const es = language === "ES";
  return (
    <section id="contact" className={styles.contact}>
      <img src="/home/silueta-noche.svg" alt="" width={824} height={684} loading="lazy" />
      <div className={`${styles.wrap} ${styles.contactInner}`}>
        <div className={styles.contactCopy}>
          <h2>{c.title}</h2>
          <p className={styles.lead}>{c.desc}</p>
          <div className={styles.actions}>
            <Link href="/booking" className={`${styles.btn} ${styles.sky}`}>
              {t.home.hero.cta}
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.steel}`}
            >
              WhatsApp {PHONE.replace("+52 ", "")}
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Omar Morales, McDrac</span>
        <div>
          <Link href="/blog">Blog</Link>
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
    </section>
  );
}
