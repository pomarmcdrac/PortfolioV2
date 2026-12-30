"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./booking.module.css";

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

interface Props {
  value: string;
  onSelect: (date: string) => void;
  locale: string;
  labels: { prevMonth: string; nextMonth: string };
  isAvailable: (date: Date) => boolean;
}

// Calendario mensual que empieza en lunes; los días sin atención no se eligen.
export default function MonthCalendar({ value, onSelect, locale, labels, isAvailable }: Props) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const initial = value ? new Date(`${value}T00:00:00`) : today;
  const [month, setMonth] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));

  const offset = (month.getDay() + 6) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const move = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  // El 1 de enero de 2024 fue lunes: sirve para sacar los nombres de los días.
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: "short" }),
  );

  return (
    <div className={styles.calendar}>
      <div className={styles.calendarHead}>
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={month <= today}
          aria-label={labels.prevMonth}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <strong aria-live="polite">
          {month.toLocaleDateString(locale, { month: "long", year: "numeric" })}
        </strong>
        <button type="button" onClick={() => move(1)} aria-label={labels.nextMonth}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.days}>
        {weekdays.map((name) => (
          <span key={name} aria-hidden="true">
            {name}
          </span>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
          const iso = toISODate(date);
          return (
            <button
              key={iso}
              type="button"
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              disabled={date < today || !isAvailable(date)}
              aria-pressed={value === iso}
              aria-label={date.toLocaleDateString(locale, {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
              onClick={() => onSelect(iso)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
