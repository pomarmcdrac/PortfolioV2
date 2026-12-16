"use client";

import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Preguntas frecuentes con <details>: el texto completo está en el HTML
// (lo leen buscadores y agentes de IA) y se despliega sin JavaScript.
export default function Faq() {
  const { t } = useLanguage();
  const f = t.faq;

  return (
    <section id="faq" style={{ paddingTop: "8rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span
          style={{
            display: "inline-block",
            color: "var(--color-secondary)",
            fontWeight: 800,
            fontSize: "0.85rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          {f.eyebrow}
        </span>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)" }}>{f.title}</h2>
      </div>

      <div style={{ maxWidth: "820px", margin: "0 auto", display: "grid", gap: "0.85rem" }}>
        {f.items.map((item) => (
          <details
            key={item.q}
            className="faq-item"
            style={{
              borderRadius: "16px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              padding: "1.1rem 1.4rem",
            }}
          >
            <summary
              style={{
                cursor: "pointer",
                listStyle: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
            >
              <h3 style={{ fontSize: "inherit", fontWeight: "inherit", margin: 0 }}>{item.q}</h3>
              <ChevronDown size={20} className="faq-chevron" style={{ flexShrink: 0, opacity: 0.6 }} />
            </summary>
            <p style={{ marginTop: "0.8rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
