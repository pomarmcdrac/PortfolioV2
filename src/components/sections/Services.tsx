"use client";

import styles from "./Services.module.css";
import {
  Smartphone,
  Server,
  CheckCircle2,
  Cpu,
  ShoppingCart,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      title: t.solutions.saas.title,
      description: t.solutions.saas.desc,
      icon: <Server size={28} />,
      features: t.solutions.saas.features || [],
    },
    {
      title: t.solutions.web.title,
      description: t.solutions.web.desc,
      icon: <ShoppingCart size={28} />,
      features: t.solutions.web.features || [],
    },
    {
      title: t.solutions.mobile.title,
      description: t.solutions.mobile.desc,
      icon: <Smartphone size={28} />,
      features: t.solutions.mobile.features || [],
    },
    {
      title: t.solutions.iot.title,
      description: t.solutions.iot.desc,
      icon: <Cpu size={28} />,
      features: t.solutions.iot.features || [],
    },
  ];

  return (
    <section id="services" className={styles.servicesContainer}>
      <h2
        style={{
          fontSize: "2.5rem",
          marginBottom: "1rem",
          textAlign: "center",
        }}
      >
        {t.solutions.title}
      </h2>
      <p
        style={{
          textAlign: "center",
          color: "rgba(255,255,255,0.6)",
          maxWidth: "600px",
          margin: "0 auto",
          fontSize: "1.1rem",
        }}
      >
        {t.solutions.subtitle}
      </p>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.iconWrapper}>{service.icon}</div>
            <h3 className={styles.title}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>

            <ul className={styles.featureList}>
              {service.features.map((feature, idx) => (
                <li key={idx} className={styles.featureItem}>
                  <CheckCircle2 className={styles.checkIcon} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </section>
  );
}
