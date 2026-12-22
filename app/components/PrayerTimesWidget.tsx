"use client";

import { useCallback, useEffect, useState } from "react";
import { SCHOOL } from "@/lib/school";

// Calls the Aladhan API directly from the visitor's browser. No backend is involved.
// Locked to the school's location (Keffi). Times are cached for the day so repeat
// visits load instantly (and still work with a weak or no connection).
// METHOD: 2 = ISNA. Change it if the local mosque follows another convention
// (3 = Muslim World League, 4 = Umm al-Qura, etc.).
const METHOD = 2;
const KEFFI = { latitude: SCHOOL.latitude, longitude: SCHOOL.longitude };

type PrayerTimes = {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

type HijriDate = {
  day: string;
  month: { en: string; ar: string };
  year: string;
  weekday: { en: string };
};

const PRAYER_ORDER: (keyof PrayerTimes)[] = [
  "Fajr",
  "Sunrise",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
];

// Sunrise is shown for reference only — it's never the countdown target.
const ACTIONABLE: (keyof PrayerTimes)[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function parseTimeToday(raw: string): Date {
  // Aladhan returns e.g. "04:25", sometimes with a trailing timezone note — strip anything non-numeric/colon.
  const clean = raw.replace(/[^\d:]/g, "");
  const [h, m] = clean.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function formatClock(d: Date): string {
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

// Faint repeating 8-point star lattice — same motif as the homepage hero, dialed
// down to a texture here so it never competes with the time list on top of it.
function LatticeBackground() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.05]"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="prayer-card-lattice"
          x="0"
          y="0"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <g stroke="#02722E" strokeWidth="0.75" fill="none">
            <rect x="10" y="10" width="24" height="24" transform="rotate(45 22 22)" />
            <rect x="16" y="16" width="12" height="12" transform="rotate(45 22 22)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#prayer-card-lattice)" />
    </svg>
  );
}

type Payload = { timings: PrayerTimes; hijri: HijriDate };
type Status = "loading" | "ready" | "error";

const CACHE_PREFIX = "almumtaz-prayer-";

// Aladhan wants DD-MM-YYYY. Using the visitor's own date avoids getting
// "yesterday" in the first hour after midnight.
function dayKey(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}-${mm}-${d.getFullYear()}`;
}

function isPayload(p: unknown): p is Payload {
  const x = p as Payload | undefined;
  return (
    !!x?.timings &&
    !!x?.hijri &&
    PRAYER_ORDER.every((k) => typeof x.timings[k] === "string") &&
    typeof x.hijri.day === "string" &&
    typeof x.hijri.month?.en === "string"
  );
}

function readCache(key: string): Payload | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    const parsed = raw ? JSON.parse(raw) : null;
    return isPayload(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, payload: Payload) {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_PREFIX + key)
      .forEach((k) => localStorage.removeItem(k));
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(payload));
  } catch {
    /* private mode or storage full: the widget still works, just without cache */
  }
}

async function fetchOnce(key: string): Promise<Payload> {
  const url =
    `https://api.aladhan.com/v1/timings/${key}` +
    `?latitude=${KEFFI.latitude}&longitude=${KEFFI.longitude}` +
    `&method=${METHOD}&timezonestring=${encodeURIComponent(SCHOOL.timezone)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const payload = { timings: json?.data?.timings, hijri: json?.data?.date?.hijri };
    if (!isPayload(payload)) throw new Error("Unexpected response");
    return payload;
  } finally {
    clearTimeout(timer);
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Shell({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div
      aria-busy={label === "loading"}
      className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-sm p-6 max-w-sm w-full"
    >
      {children}
    </div>
  );
}

function Skeleton() {
  const bar = "animate-pulse rounded bg-ink/10";
  return (
    <Shell label="loading">
      <span className="sr-only">Loading prayer times</span>
      <div className={`${bar} h-5 w-36`} />
      <div className={`${bar} mt-3 h-3 w-24`} />
      <div className={`${bar} mt-2 mb-5 h-3 w-44`} />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between py-2.5">
          <div className={`${bar} h-4 w-16`} />
          <div className={`${bar} h-4 w-20`} />
        </div>
      ))}
      <div className="mt-4 flex flex-col items-center gap-2 border-t border-ink/10 pt-4">
        <div className={`${bar} h-3 w-20`} />
        <div className={`${bar} h-7 w-32`} />
      </div>
    </Shell>
  );
}

export default function PrayerTimesWidget() {
  const [data, setData] = useState<Payload | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [now, setNow] = useState<Date | null>(null);
  const [day, setDay] = useState<string | null>(null);

  const load = useCallback(async (key: string) => {
    // 1. Show today's cached times immediately, if we have them.
    const cached = readCache(key);
    if (cached) {
      setData(cached);
      setStatus("ready");
      return;
    }
    // 2. Otherwise fetch, with a timeout and up to three tries.
    setStatus("loading");
    for (const delay of [0, 1500, 4000]) {
      if (delay) await wait(delay);
      try {
        const payload = await fetchOnce(key);
        writeCache(key, payload);
        setData(payload);
        setStatus("ready");
        return;
      } catch {
        /* try again */
      }
    }
    setStatus("error");
  }, []);

  // Start on the client only, so the server and browser never disagree about the time.
  useEffect(() => {
    const d = new Date();
    setNow(d);
    setDay(dayKey(d));
  }, []);

  useEffect(() => {
    if (day) load(day);
  }, [day, load]);

  // Live countdown tick, and roll over to the new day at midnight.
  useEffect(() => {
    const interval = setInterval(() => {
      const d = new Date();
      setNow(d);
      setDay((prev) => (prev && prev !== dayKey(d) ? dayKey(d) : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const times = data?.timings ?? null;
  const hijri = data?.hijri ?? null;

  if (status === "error" && !data) {
    return (
      <Shell>
        <p className="font-display text-lg text-ink">Prayer Times</p>
        <p className="mt-2 text-sm text-ink/60">
          We couldn&apos;t load today&apos;s prayer times. Please check your connection.
        </p>
        <button
          type="button"
          onClick={() => day && load(day)}
          className="mt-4 rounded-full bg-emerald px-5 py-2 text-sm font-semibold text-cream transition hover:bg-emerald-dark"
        >
          Try again
        </button>
      </Shell>
    );
  }

  if (!times || !hijri || !now) return <Skeleton />;

  // Find the next actionable prayer; wrap to tomorrow's Fajr once Isha has passed today.
  let nextKey: keyof PrayerTimes = "Fajr";
  let nextDate = parseTimeToday(times.Fajr);
  nextDate.setDate(nextDate.getDate() + 1);
  for (const key of ACTIONABLE) {
    const t = parseTimeToday(times[key]);
    if (t.getTime() > now.getTime()) {
      nextKey = key;
      nextDate = t;
      break;
    }
  }
  const countdownMs = nextDate.getTime() - now.getTime();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-sm p-6 max-w-sm w-full">
      <LatticeBackground />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-emerald text-lg" aria-hidden>
            🕋
          </span>
          <h2 className="font-display text-lg text-ink">Prayer Times</h2>
        </div>
        <p className="text-xs uppercase tracking-widest text-gold/80">
          Keffi, Nigeria
        </p>
        <p className="text-xs text-ink/50 mb-4">
          {hijri.weekday.en}, {hijri.day} {hijri.month.en} {hijri.year} AH
        </p>

        <ul className="divide-y divide-ink/5">
          {PRAYER_ORDER.map((key) => {
            const isSunrise = key === "Sunrise";
            const isNext = key === nextKey;
            return (
              <li
                key={key}
                className={[
                  "flex items-center justify-between py-2.5 px-2 -mx-2 rounded-lg",
                  isSunrise ? "bg-cream/80" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "text-sm",
                    isNext
                      ? "font-semibold text-gold"
                      : isSunrise
                      ? "text-ink/45"
                      : "text-ink/70",
                  ].join(" ")}
                >
                  {key}
                </span>
                <span
                  className={[
                    "text-sm tabular-nums",
                    isNext
                      ? "font-semibold text-gold"
                      : isSunrise
                      ? "text-ink/45"
                      : "text-ink",
                  ].join(" ")}
                >
                  {formatClock(parseTimeToday(times[key]))}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 pt-4 border-t border-ink/10 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gold/80">
            Next prayer
          </p>
          <p className="font-display text-lg font-semibold text-gold mt-0.5">
            {nextKey}
          </p>
          <p className="text-2xl font-bold tabular-nums text-emerald mt-1">
            {formatCountdown(countdownMs)}
          </p>
        </div>
      </div>
    </div>
  );
}
