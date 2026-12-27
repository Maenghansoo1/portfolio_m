"use client";

import { useEffect, useState } from "react";
import { formatKoreaDateTime } from "@/lib/time";

export function KoreaClock() {
  const [now, setNow] = useState<ReturnType<typeof formatKoreaDateTime> | null>(null);

  useEffect(() => {
    const update = () => setNow(formatKoreaDateTime(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="clock" aria-label="한국 현재 날짜와 시간">
      <span>{now?.day ?? "-- --- ----"}</span>
      <time dateTime={now ? `${now.day} ${now.time} UTC+09:00` : undefined}>{now?.time ?? "--:--:--"} KST (UTC+9)</time>
    </div>
  );
}

export function KoreaYear() {
  const [year, setYear] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setYear(formatKoreaDateTime(new Date()).year);
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return <span aria-label="Copyright year">{year ?? "----"}</span>;
}

