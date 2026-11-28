"use client"; // runs a live clock in the browser

import { useSyncExternalStore } from "react";
import { VT323 } from "next/font/google";

// Pixel "CRT" font for the digits. next/font loads it at build time and
// self-hosts it, so there's no request to Google from the visitor's browser.
const vt323 = VT323({ weight: "400", subsets: ["latin"] });

// A tiny "clock" React can subscribe to: ticks once per second.
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const getNowSeconds = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null; // on the server we don't know the visitor's time yet

// Faint horizontal lines over the panel, like an old monitor
const scanlines =
  "bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,rgb(255_255_255/0.035)_2px,rgb(255_255_255/0.035)_3px)]";

// Phosphor glow on the digits
const glow = "[text-shadow:0_0_12px_#5392c899]";

type Mode = "awaiting" | "syncing" | "counting" | "liftoff";

const status: Record<Mode, { light: string; word: string; line: string }> = {
  awaiting: { light: "bg-star", word: "Standby", line: "Awaiting launch date" },
  syncing: { light: "bg-muted", word: "Sync", line: "Acquiring signal" },
  counting: { light: "bg-accent", word: "Live", line: "Countdown active" },
  liftoff: { light: "bg-star", word: "Go", line: "We have liftoff" },
};

/** Counts down to `target` (an ISO date string), styled as a retro mission-control readout. */
export default function Countdown({ target }: { target: string }) {
  const now = useSyncExternalStore(subscribe, getNowSeconds, getServerNow);

  const targetSeconds = target ? Math.floor(new Date(target).getTime() / 1000) : NaN;
  const left = now === null || Number.isNaN(targetSeconds) ? 0 : Math.max(0, targetSeconds - now);

  // No date (or an unreadable one) -> awaiting. Before the browser clock is known
  // (server render + first paint) -> syncing, so we never flash "LIFTOFF" or zeros.
  const mode: Mode = Number.isNaN(targetSeconds)
    ? "awaiting"
    : now === null
      ? "syncing"
      : left === 0
        ? "liftoff"
        : "counting";

  const showDigits = mode === "counting";
  const units = [
    { label: "Days", value: Math.floor(left / 86400), width: 3, blank: "---" },
    { label: "Hrs", value: Math.floor((left % 86400) / 3600), width: 2, blank: "--" },
    { label: "Min", value: Math.floor((left % 3600) / 60), width: 2, blank: "--" },
    { label: "Sec", value: left % 60, width: 2, blank: "--" },
  ];

  // What screen readers get instead of "042 colon 07 ..."
  const spoken =
    mode === "counting"
      ? `${units[0].value} days, ${units[1].value} hours, ${units[2].value} minutes, ${units[3].value} seconds until the event starts`
      : mode === "liftoff"
        ? "The event has started"
        : mode === "awaiting"
          ? "Launch date not announced yet"
          : "Loading countdown";

  const s = status[mode];

  return (
    <div
      role="timer"
      aria-label="Time until the event starts"
      aria-live="off" // don't announce every tick
      className="relative w-full max-w-[450px] overflow-hidden rounded-xl border border-line bg-surface"
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest text-muted">
        <span>
          <span aria-hidden="true" className="text-accent">
            ●{" "}
          </span>
          Mission clock
        </span>
        <span className="flex items-center gap-2">
          {s.word}
          <span aria-hidden="true" className={`size-2 rounded-full ${s.light} motion-safe:animate-pulse`} />
        </span>
      </div>

      {/* Readout */}
      <div className={`${vt323.className} px-4 pb-3 pt-4 text-accent`}>
        <span className="sr-only">{spoken}</span>

        {mode === "liftoff" ? (
          <p aria-hidden="true" className={`text-center text-5xl leading-none tracking-[0.2em] sm:text-6xl ${glow}`}>
            LIFTOFF
          </p>
        ) : (
          <div aria-hidden="true" className="flex items-start justify-center gap-x-1.5 sm:gap-x-2">
            <span className="pt-1.5 text-xl leading-none text-text-soft sm:pt-2 sm:text-2xl">T-MINUS</span>
            {units.map((u, i) => (
              <div key={u.label} className="flex items-start gap-x-1.5 sm:gap-x-2">
                {i > 0 && <span className={`text-[1.875rem] leading-none sm:text-[2.5rem] ${glow}`}>:</span>}
                <div className="flex flex-col items-center">
                  <span className={`text-[1.875rem] leading-none tabular-nums sm:text-[2.5rem] ${glow}`}>
                    {showDigits ? String(u.value).padStart(u.width, "0") : u.blank}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">{u.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status line */}
      <p className="border-t border-line px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-muted">
        <span aria-hidden="true">&gt; </span>
        {s.line}
      </p>

      {/* Scanlines on top of everything, but clicks pass through */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${scanlines}`} />
    </div>
  );
}
