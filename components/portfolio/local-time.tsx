"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";

const TIMEZONE = "America/Sao_Paulo";
const LOCATION = "São Paulo, BR";

function formatTime(date: Date, hour12: boolean) {
  return new Intl.DateTimeFormat(hour12 ? "en-US" : "pt-BR", {
    timeZone: TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12,
  })
    .format(date)
    .toLowerCase()
    .replace(/\u202f/g, " ");
}

export function LocalTime({ locale }: { locale: Locale }) {
  const [now, setNow] = useState<Date | null>(null);
  const [hour12, setHour12] = useState(locale !== "pt-BR");

  useEffect(() => {
    setHour12(locale !== "pt-BR");
  }, [locale]);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = now ? formatTime(now, hour12) : "--:--";
  const label = `${LOCATION} | ${time}`;

  return (
    <button
      type="button"
      onClick={() => setHour12((value) => !value)}
      aria-label={label}
      title={hour12 ? "24h" : "12h"}
      className="inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap text-[13px] text-muted-foreground focus:outline-none sm:text-sm"
    >
      <span>{LOCATION}</span>
      <span className="mx-1.5 text-border">|</span>
      <span className="tabular-nums">{time}</span>
    </button>
  );
}
