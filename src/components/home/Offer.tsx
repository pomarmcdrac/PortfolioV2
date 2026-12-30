"use client";

/* eslint-disable @next/next/no-img-element */
import { useLanguage } from "@/context/LanguageContext";
import { WHATSAPP_URL } from "@/lib/site";
import styles from "./home.module.css";

export function Services() {
  const { t } = useLanguage();
  const s = t.home.services;
  return (
    <section id="services" className={`${styles.wrap} ${styles.services}`}>
      <h2>{s.title}</h2>
      <div>
        {s.items.map((item) => (
          <div key={item.title} className={styles.service}>
            <h3>{item.title}</h3>
            <p className={styles.why}>{item.why}</p>
            <p className={styles.what}>{item.what}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  const { t } = useLanguage();
  const p = t.home.process;
  return (
    <section id="process" className={styles.process}>
      <img src="/home/silueta-azul.svg" alt="" width={824} height={684} loading="lazy" />
      <div className={`${styles.wrap} ${styles.processInner}`}>
        <h2>{p.title}</h2>
        <ol>
          {p.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PriceAndAbout() {
  const { t } = useLanguage();
  const { price, about } = t.home;
  return (
    <section aria-label={price.label} className={styles.price}>
      <div className={`${styles.wrap} ${styles.priceInner}`}>
        <div className={styles.priceCopy}>
          <h2>
            <small>{price.from}</small> <span>$500</span> <small>{price.currency}</small>
          </h2>
          <p className={styles.lead}>{price.desc}</p>
        </div>
        <div className={styles.about}>
          <h2>{about.title}</h2>
          <p className={styles.lead}>{about.work}</p>
          <p className={styles.lead}>{about.place}</p>
        </div>
      </div>
    </section>
  );
}

// Preguntas frecuentes con <details>: el texto completo está en el HTML
// (lo leen buscadores y agentes de IA) y se despliega sin JavaScript.
export function Faq() {
  const { t } = useLanguage();
  const ask = t.home.faq;
  return (
    <section id="faq" className={`${styles.wrap} ${styles.faq}`}>
      <div className={styles.faqIntro}>
        <h2>{t.faq.title}</h2>
        <p className={styles.lead}>
          {ask.ask}{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {ask.askLink}
          </a>
          .
        </p>
      </div>
      <div>
        {t.faq.items.map((item, i) => (
          <details key={item.q} open={i === 0}>
            <summary>
              <h3>{item.q}</h3>
              <span aria-hidden="true">+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
