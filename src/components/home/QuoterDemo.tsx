"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./home.module.css";

// Precios de ejemplo en MXN, en el mismo orden que t.home.quoter.products.
const PRICES = [1850, 690, 420];
const ENGRAVING = 180;
const COLOR = 120;
const MAX_PIECES = 99;

const money = (n: number) => `$${n.toLocaleString("es-MX")}`;

export default function QuoterDemo() {
  const { t } = useLanguage();
  const q = t.home.quoter;
  const [product, setProduct] = useState(0);
  const [engraving, setEngraving] = useState(true);
  const [color, setColor] = useState(false);
  const [pieces, setPieces] = useState(1);

  const unit = PRICES[product] + (engraving ? ENGRAVING : 0) + (color ? COLOR : 0);

  return (
    <section id="cases" className={styles.quoter}>
      <div className={`${styles.wrap} ${styles.quoterInner}`}>
        <div className={styles.split}>
          <h2>{q.title}</h2>
          <p className={styles.lead}>{q.desc}</p>
        </div>

        <div className={styles.demo}>
          <div className={styles.controls}>
            <div className={styles.group} role="group" aria-labelledby="q-product">
              <h3 id="q-product">{q.product}</h3>
              <div className={styles.options}>
                {q.products.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    className={styles.option}
                    aria-pressed={product === i}
                    onClick={() => setProduct(i)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.group} role="group" aria-labelledby="q-custom">
              <h3 id="q-custom">{q.custom}</h3>
              <div className={styles.options}>
                <button
                  type="button"
                  className={styles.option}
                  aria-pressed={engraving}
                  onClick={() => setEngraving(!engraving)}
                >
                  {q.engraving}
                </button>
                <button
                  type="button"
                  className={styles.option}
                  aria-pressed={color}
                  onClick={() => setColor(!color)}
                >
                  {q.color}
                </button>
              </div>
            </div>
            <div className={styles.group} role="group" aria-labelledby="q-pieces">
              <h3 id="q-pieces">{q.pieces}</h3>
              <div className={styles.stepper}>
                <button
                  type="button"
                  aria-label={q.remove}
                  onClick={() => setPieces((n) => Math.max(1, n - 1))}
                >
                  −
                </button>
                <output aria-live="polite">{pieces}</output>
                <button
                  type="button"
                  aria-label={q.add}
                  onClick={() => setPieces((n) => Math.min(MAX_PIECES, n + 1))}
                >
                  +
                </button>
              </div>
            </div>
            <p className={styles.note}>{q.note}</p>
          </div>

          <div className={styles.sheetSide}>
            <div className={styles.sheet}>
              <div className={styles.sheetHead}>
                <strong>{q.doc}</strong>
                <span>{q.folio}</span>
              </div>
              <div className={styles.line}>
                <span>
                  {pieces} × {q.products[product]}
                </span>
                <span>{money(PRICES[product] * pieces)}</span>
              </div>
              <div className={`${styles.line} ${engraving ? "" : styles.off}`}>
                <span>{q.engraving}</span>
                <span>{engraving ? money(ENGRAVING * pieces) : q.noEngraving}</span>
              </div>
              <div className={`${styles.line} ${color ? "" : styles.off}`}>
                <span>{q.color}</span>
                <span>{color ? money(COLOR * pieces) : q.noColor}</span>
              </div>
              <div className={styles.total} aria-live="polite">
                <span>{q.total}</span>
                <strong>{money(unit * pieces)}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.quoterFoot}>
          <a
            href="https://quoter.mcdrac.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.ice}`}
          >
            {q.open}
          </a>
          <span>{q.audience}</span>
        </div>
      </div>
    </section>
  );
}
