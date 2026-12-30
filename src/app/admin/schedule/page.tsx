"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  createBlockedDate,
  deleteBlockedDate,
  getBlockedDates,
  getGoogleCalendarAuthUrl,
  getScheduleConfig,
  updateScheduleConfig,
} from "@/lib/api";
import styles from "../admin.module.css";

// 0 es domingo; la semana se muestra desde el lunes.
const WEEK = [1, 2, 3, 4, 5, 6, 0];
const INTERVALS = [15, 30, 45, 60];

interface ScheduleConfig {
  workDays: number[];
  startHour: string;
  endHour: string;
  interval: number;
  breaks: { start: string; end: string }[];
}

interface BlockedDate {
  id: string;
  date: string;
  reason?: string;
}

type Section = "calendar" | "hours" | "blocked";
type Status = { section: Section; ok: boolean; message: string };

const toDay = (date: string) => (date || "").slice(0, 10);

async function loadBlockedDates(): Promise<BlockedDate[]> {
  const dates: BlockedDate[] = await getBlockedDates();
  return dates.sort((a, b) => toDay(a.date).localeCompare(toDay(b.date)));
}

export default function ScheduleAdminPage() {
  const { t, language } = useLanguage();
  const s = t.admin.schedule;
  const locale = language === "ES" ? "es-MX" : "en-US";

  const [config, setConfig] = useState<ScheduleConfig | null>(null);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [newDate, setNewDate] = useState("");
  const [newBreak, setNewBreak] = useState({ start: "", end: "" });
  const [busy, setBusy] = useState<Section | null>(null);
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    Promise.all([getScheduleConfig(), loadBlockedDates()]).then(([data, dates]) => {
      setConfig({
        workDays: data.workDays,
        startHour: data.startHour,
        endHour: data.endHour,
        interval: data.interval,
        breaks: data.breaks,
      });
      setBlockedDates(dates);
    });
  }, []);

  if (!config) {
    return (
      <div className={styles.schedule} role="status">
        <p>{s.loading}</p>
      </div>
    );
  }

  const update = (changes: Partial<ScheduleConfig>) => setConfig({ ...config, ...changes });

  const connectCalendar = async () => {
    setBusy("calendar");
    setStatus(null);
    try {
      window.location.assign(await getGoogleCalendarAuthUrl());
    } catch (error) {
      setStatus({
        section: "calendar",
        ok: false,
        message: error instanceof Error ? error.message : s.connectionError,
      });
      setBusy(null);
    }
  };

  const save = async () => {
    setBusy("hours");
    setStatus(null);
    const ok = await updateScheduleConfig(config);
    setStatus({ section: "hours", ok, message: ok ? s.success : s.error });
    setBusy(null);
  };

  const toggleDay = (day: number) =>
    update({
      workDays: config.workDays.includes(day)
        ? config.workDays.filter((d) => d !== day)
        : [...config.workDays, day].sort(),
    });

  const addBreak = () => {
    update({ breaks: [...config.breaks, newBreak] });
    setNewBreak({ start: "", end: "" });
  };

  // Los días bloqueados se guardan al momento, sin tocar lo que esté a medio
  // editar en el horario.
  const changeBlockedDates = async (
    action: () => Promise<boolean>,
    messages: { ok: string; fail: string },
  ) => {
    setBusy("blocked");
    setStatus(null);
    const ok = await action();
    if (ok) setBlockedDates(await loadBlockedDates());
    setStatus({ section: "blocked", ok, message: ok ? messages.ok : messages.fail });
    setBusy(null);
  };

  const addBlockedDate = async () => {
    if (!blockedDates.some((d) => toDay(d.date) === newDate)) {
      await changeBlockedDates(() => createBlockedDate({ date: newDate }), {
        ok: s.dateAdded,
        fail: s.dateAddError,
      });
    }
    setNewDate("");
  };

  const formatDate = (date: string) =>
    new Date(`${toDay(date)}T12:00:00`).toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
  const upcoming = blockedDates.filter((d) => toDay(d.date) >= today);
  const past = blockedDates.filter((d) => toDay(d.date) < today);

  const statusOf = (section: Section) => (
    <div role="status">
      {status?.section === section && (
        <p className={status.ok ? styles.ok : styles.fail}>{status.message}</p>
      )}
    </div>
  );

  const dateList = (dates: BlockedDate[]) => (
    <ul className={styles.list}>
      {dates.map((d) => (
        <li key={d.id}>
          <span>
            {formatDate(d.date)}
            {d.reason && d.reason !== "Blocked" && `, ${d.reason}`}
          </span>
          <button
            type="button"
            disabled={busy === "blocked"}
            aria-label={`${s.remove} ${formatDate(d.date)}`}
            onClick={() =>
              changeBlockedDates(() => deleteBlockedDate(d.id), {
                ok: s.dateRemoved,
                fail: s.dateRemoveError,
              })
            }
          >
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.schedule}>
      <header>
        <h1>{s.title}</h1>
        <p>{s.subtitle}</p>
      </header>

      <section className={styles.card}>
        <h2>Google Calendar</h2>
        <div className={styles.calendarRow}>
          <p>{s.calendarDesc}</p>
          <button
            type="button"
            className={`${styles.btn} ${styles.secondary}`}
            onClick={connectCalendar}
            disabled={busy === "calendar"}
          >
            {busy === "calendar" ? s.connecting : s.connect}
          </button>
        </div>
        {statusOf("calendar")}
      </section>

      <section className={styles.card}>
        <h2>{s.generalTitle}</h2>
        <div className={styles.row}>
          <div className={styles.input}>
            <label htmlFor="start-hour">{s.startHour}</label>
            <input
              id="start-hour"
              type="time"
              value={config.startHour}
              onChange={(e) => update({ startHour: e.target.value })}
            />
          </div>
          <div className={styles.input}>
            <label htmlFor="end-hour">{s.endHour}</label>
            <input
              id="end-hour"
              type="time"
              value={config.endHour}
              onChange={(e) => update({ endHour: e.target.value })}
            />
          </div>
          <div className={styles.input}>
            <label htmlFor="interval">{s.interval}</label>
            <select
              id="interval"
              value={config.interval}
              onChange={(e) => update({ interval: Number(e.target.value) })}
            >
              {INTERVALS.map((n) => (
                <option key={n} value={n}>
                  {n} {s.minutes}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.group}>
          <h3>{s.workDaysTitle}</h3>
          <div className={styles.days}>
            {WEEK.map((day) => (
              <button
                key={day}
                type="button"
                aria-pressed={config.workDays.includes(day)}
                onClick={() => toggleDay(day)}
              >
                {s.weekdays[day]}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <h3>{s.breaksTitle}</h3>
          {config.breaks.length === 0 ? (
            <p>{s.noBreaks}</p>
          ) : (
            <ul className={styles.list}>
              {config.breaks.map((b, i) => (
                <li key={`${b.start}-${b.end}-${i}`}>
                  <span>
                    {b.start} – {b.end}
                  </span>
                  <button
                    type="button"
                    aria-label={`${s.remove} ${b.start} – ${b.end}`}
                    onClick={() => update({ breaks: config.breaks.filter((_, j) => j !== i) })}
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className={styles.row}>
            <div className={styles.input}>
              <label htmlFor="break-start">{s.breakStart}</label>
              <input
                id="break-start"
                type="time"
                value={newBreak.start}
                onChange={(e) => setNewBreak({ ...newBreak, start: e.target.value })}
              />
            </div>
            <div className={styles.input}>
              <label htmlFor="break-end">{s.breakEnd}</label>
              <input
                id="break-end"
                type="time"
                value={newBreak.end}
                onChange={(e) => setNewBreak({ ...newBreak, end: e.target.value })}
              />
            </div>
            <button
              type="button"
              className={`${styles.btn} ${styles.secondary}`}
              onClick={addBreak}
              disabled={!newBreak.start || !newBreak.end}
            >
              <Plus size={18} aria-hidden="true" /> {s.addBreak}
            </button>
          </div>
        </div>

        <div className={styles.save}>
          <button
            type="button"
            className={`${styles.btn} ${styles.primary}`}
            onClick={save}
            disabled={busy === "hours"}
          >
            {busy === "hours" ? s.saving : s.save}
          </button>
          {statusOf("hours")}
        </div>
      </section>

      <section className={styles.card}>
        <h2>{s.blockedDatesTitle}</h2>
        <div className={styles.row}>
          <div className={styles.input}>
            <label htmlFor="blocked-date">{s.date}</label>
            <input
              id="blocked-date"
              type="date"
              min={today}
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={`${styles.btn} ${styles.secondary}`}
            onClick={addBlockedDate}
            disabled={!newDate || busy === "blocked"}
          >
            <Plus size={18} aria-hidden="true" /> {s.addDate}
          </button>
        </div>
        {statusOf("blocked")}
        {upcoming.length === 0 ? <p>{s.noBlockedDates}</p> : dateList(upcoming)}
        {past.length > 0 && (
          <details className={styles.past}>
            <summary>
              {s.pastDates} ({past.length})
            </summary>
            {dateList(past)}
          </details>
        )}
      </section>
    </div>
  );
}
