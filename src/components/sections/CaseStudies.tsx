"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lock,
  Target,
  Sparkles,
  Users,
  FileText,
  Printer,
  CheckCheck,
  Heart,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./CaseStudies.module.css";

type CaseKey = "quoter" | "wedding" | "nutrichips";

// Productos en producción (Vercel, *.mcdrac.com). Solo se enlazan los propios;
// los sistemas de clientes son privados. Los mockups son ilustraciones.
const CASES: {
  key: CaseKey;
  liveUrl?: string;
  stack: string[];
  theme: string;
}[] = [
  {
    key: "quoter",
    liveUrl: "https://quoter.mcdrac.com",
    stack: ["Flutter Web", "Firebase", "PDF"],
    theme: styles.themeQuoter,
  },
  {
    key: "wedding",
    liveUrl: "https://boda.mcdrac.com",
    stack: ["Next.js", "Supabase", "WhatsApp"],
    theme: styles.themeWedding,
  },
  {
    key: "nutrichips",
    stack: ["Next.js", "Firebase", "WhatsApp API", "PWA"],
    theme: styles.themeNutri,
  },
];

export function QuoterMock() {
  const { t } = useLanguage();
  const m = t.cases.items.quoter.mock;
  return (
    <div className={styles.quoter}>
      <div className={styles.doc}>
        <div className={styles.docHead}>
          <span className={styles.docLogo}>Q</span>
          <div>
            <strong>{m.doc} #0042</strong>
            <small>quoter.mcdrac.com</small>
          </div>
        </div>
        <div className={styles.docLine}>
          <span>{m.item1}</span>
          <b>$1,850</b>
        </div>
        <div className={styles.docLine}>
          <span>{m.item2}</span>
          <b>$420</b>
        </div>
        <div className={styles.docTotal}>
          <span>{m.total}</span>
          <b>$2,270</b>
        </div>
        <span className={styles.docBtn}>
          <FileText size={14} /> {m.send}
        </span>
      </div>
      <div className={styles.chips}>
        <span>Piel</span>
        <span className={styles.chipOn}>Grabado</span>
        <span>Color</span>
      </div>
    </div>
  );
}

export function WeddingMock() {
  const { t } = useLanguage();
  const m = t.cases.items.wedding.mock;
  return (
    <div className={styles.wedding}>
      <div className={styles.envelope} />
      <div className={styles.invite}>
        <Heart size={18} className={styles.heart} />
        <small>{m.save}</small>
        <p className={styles.script}>Ana &amp; Luis</p>
        <div className={styles.countdown}>
          {["120", "08", "45"].map((n, i) => (
            <div key={i}>
              <b>{n}</b>
              <small>{m.units[i]}</small>
            </div>
          ))}
        </div>
        <span className={styles.guest}>{m.guest}</span>
        <span className={styles.rsvp}>{m.rsvp}</span>
      </div>
    </div>
  );
}

export function NutriMock() {
  const { t } = useLanguage();
  const m = t.cases.items.nutrichips.mock;
  return (
    <div className={styles.nutri}>
      <div className={styles.chat}>
        <small>{m.chat}</small>
        <div className={styles.bubble}>
          {m.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <span>
            10:24 <CheckCheck size={12} />
          </span>
        </div>
      </div>
      <div className={styles.flow}>
        <span />
      </div>
      <div className={styles.ticket}>
        <strong>NutriChips</strong>
        <small>
          {m.ticket} #1024 · {m.auto}
        </small>
        <hr />
        {m.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <hr />
        <span className={styles.printed}>
          <Printer size={13} /> {m.printed}
        </span>
      </div>
    </div>
  );
}

const MOCKS: Record<CaseKey, () => React.JSX.Element> = {
  quoter: QuoterMock,
  wedding: WeddingMock,
  nutrichips: NutriMock,
};

export default function CaseStudies() {
  const { t } = useLanguage();
  const c = t.cases;
  const industries = [...c.industries, ...c.industries];

  return (
    <section id="cases" className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <span className={styles.eyebrow}>{c.eyebrow}</span>
        <h2 className={styles.heading}>{c.title}</h2>
        <p className={styles.subtitle}>{c.subtitle}</p>
      </motion.div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {industries.map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>

      <div className={styles.list}>
        {CASES.map((item, index) => {
          const copy = c.items[item.key];
          const Mock = MOCKS[item.key];
          const reversed = index % 2 === 1;
          return (
            <article
              key={item.key}
              className={`${styles.row} ${item.theme} ${reversed ? styles.reversed : ""}`}
            >
              <motion.div
                className={styles.copy}
                initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.tag}>{copy.tag}</span>
                  {!item.liveUrl && (
                    <span className={styles.private}>
                      <Lock size={14} /> {c.private}
                    </span>
                  )}
                </div>

                <h3 className={styles.title}>{copy.title}</h3>
                <p className={styles.audience}>
                  <Users size={16} /> {copy.audience}
                </p>

                <div className={styles.block}>
                  <span className={styles.label}>
                    <Target size={14} /> {c.problemLabel}
                  </span>
                  <p>{copy.problem}</p>
                </div>
                <div className={styles.block}>
                  <span className={styles.label}>
                    <Sparkles size={14} /> {c.solutionLabel}
                  </span>
                  <p>{copy.solution}</p>
                </div>

                <div className={styles.stack}>
                  {item.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className={styles.actions}>
                  <Link href="/booking" className={styles.cta}>
                    {c.cta}
                  </Link>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.liveLink}
                    >
                      {c.visit} <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </motion.div>

              <motion.div
                className={styles.stage}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
                aria-hidden="true"
              >
                <div className={styles.stageGlow} />
                <Mock />
              </motion.div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
