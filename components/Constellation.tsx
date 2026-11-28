"use client"; // listens to scrolling in the browser

import { useEffect, useRef, type CSSProperties } from "react";
import { constellation } from "@/lib/content";

/**
 * "Stars → statistics": as you scroll through this section, scattered stars
 * fly into a dot histogram, constellation lines connect the tops of the
 * columns, and a bell curve draws itself over them.
 *
 * HOW IT WORKS
 * JavaScript sets just ONE number: the CSS variable --p (scroll progress, 0 → 1)
 * on the stage element. Every star already knows its start (--x0, --y0) and end
 * (--x1, --y1) position, and CSS calc() works out where it should be for the
 * current --p. So scrolling never re-renders React; the browser only
 * recalculates styles, which is cheap.
 */

// ---------- The picture, computed once (same on server and browser) ----------

const W = 1000; // SVG coordinate space (the viewBox), scaled to fit the screen
const H = 520;
const BASELINE = 470; // y of the histogram's floor
const GAP = 24; // vertical distance between stacked stars
const BINS = 15;
const BIN_W = 56;
const SIGMA = 150; // spread of the bell curve, in SVG units
const TARGET_STARS = 90;

/** Standard normal density φ(z): the bell curve's shape */
const phi = (z: number) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);

/** Expected number of stars in a bin centered at x */
const expected = (x: number) => (TARGET_STARS * BIN_W * phi((x - W / 2) / SIGMA)) / SIGMA;

/**
 * Tiny seeded random number generator (mulberry32). Math.random() would give
 * different stars on the server and in the browser, and React would complain
 * that the HTML doesn't match (a "hydration mismatch"). A fixed seed means
 * the same "random" numbers every time.
 */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = { x0: number; y0: number; x1: number; y1: number; r: number; delay: number; color: string };

function buildStars() {
  const rand = seeded(1809); // 1809: the year Gauss published the normal distribution
  const stars: Star[] = [];
  const columnTops: [number, number][] = [];

  for (let b = 0; b < BINS; b++) {
    const x = W / 2 + (b - (BINS - 1) / 2) * BIN_W;
    const count = Math.round(expected(x));
    for (let k = 0; k < count; k++) {
      const y = BASELINE - GAP / 2 - k * GAP;
      const isNorthStar = b === (BINS - 1) / 2 && k === count - 1; // top of the middle column = the mean
      stars.push({
        x0: 30 + rand() * (W - 60),
        y0: 30 + rand() * (H - 60),
        x1: x,
        y1: y,
        r: isNorthStar ? 6 : 1.6 + rand() * 2.4,
        delay: rand() * 0.35,
        color: isNorthStar ? "var(--star)" : rand() < 0.3 ? "#9cc8ef" : "var(--text)",
      });
      if (k === count - 1) columnTops.push([x, y]);
    }
  }

  // Bell curve drawn over the columns: height = expected count × spacing
  const curve: string[] = [];
  for (let x = 90; x <= W - 90; x += 10) {
    curve.push(`${x},${(BASELINE - expected(x) * GAP).toFixed(1)}`);
  }

  return {
    stars,
    lines: columnTops.map(([x, y]) => `${x},${y}`).join(" "),
    curve: `M${curve.join(" L")}`,
  };
}

const { stars, lines, curve } = buildStars();

// ---------- CSS formulas driven by --p ----------

/** 0 → 1 as --p goes from `start` to `start + length` (clamped) */
const ramp = (start: number, length: number) => `clamp(0, (var(--p) - ${start}) / ${length}, 1)`;

function starStyle(s: Star) {
  return {
    fill: s.color,
    "--x0": `${s.x0.toFixed(1)}px`,
    "--y0": `${s.y0.toFixed(1)}px`,
    "--x1": `${s.x1}px`,
    "--y1": `${s.y1}px`,
    // --t: this star's own progress (stars start at different times, so they don't move in lockstep)
    "--t": `clamp(0, (var(--p) - ${s.delay.toFixed(3)}) / 0.45, 1)`,
    // --e: "smoothstep" easing: starts slow, speeds up, settles gently
    "--e": "calc(var(--t) * var(--t) * (3 - 2 * var(--t)))",
    transform:
      "translate(calc(var(--x0) + (var(--x1) - var(--x0)) * var(--e)), calc(var(--y0) + (var(--y1) - var(--y0)) * var(--e)))",
  } as CSSProperties;
}

// ---------- Component ----------

export default function Constellation() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    // People who asked their OS for less motion just see the finished bell curve
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduceMotion.matches) {
        stage.style.setProperty("--p", "1");
        return;
      }
      // How far we've scrolled through the section: 0 at its top, 1 when its bottom reaches the screen's bottom
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      stage.style.setProperty("--p", p.toFixed(4));
    };

    // Scroll events can fire many times per frame. requestAnimationFrame
    // batches them so we update at most once per screen refresh.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduceMotion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduceMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    // Tall section + sticky inner box = the picture stays on screen while you scroll "through" it
    <section ref={sectionRef} aria-labelledby="constellation-title" className="relative h-[260vh]">
      <div
        ref={stageRef}
        style={{ "--p": 0 } as CSSProperties}
        className="sticky top-[68px] flex h-[calc(100svh-68px)] flex-col items-center justify-center gap-6 overflow-hidden px-6"
      >
        {/* Captions: both stay in the page (screen readers read both); they cross-fade */}
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
          {constellation.eyebrow}
        </span>
        {/* Both captions sit in the same grid cell, stacked on top of each other */}
        <div className="-mt-2 grid max-w-2xl text-center">
          <div className="[grid-area:1/1]" style={{ opacity: `calc(1 - ${ramp(0.3, 0.2)})` }}>
            <h2
              id="constellation-title"
              className="text-4xl font-black uppercase leading-none [font-stretch:80%] md:text-6xl"
            >
              {constellation.before.title}
            </h2>
            <p className="mt-3 text-text-soft md:text-lg">{constellation.before.text}</p>
          </div>
          <div className="[grid-area:1/1]" style={{ opacity: ramp(0.6, 0.2) }}>
            <p className="text-4xl font-black uppercase leading-none text-accent [font-stretch:80%] md:text-6xl">
              {constellation.after.title}
            </p>
            <p className="mt-3 text-text-soft md:text-lg">{constellation.after.text}</p>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          // Capped by screen height too, so the whole chart fits on short laptop screens
          className="max-h-[55svh] w-full max-w-5xl"
          role="img"
          aria-label="Scattered stars rearranging themselves into a bell curve"
        >
          {/* Floor line */}
          <line
            x1={80}
            x2={W - 80}
            y1={BASELINE}
            y2={BASELINE}
            strokeWidth={2}
            style={{ stroke: "var(--line)", opacity: ramp(0.5, 0.2) }}
          />

          {/* Stars. cx/cy stay 0: CSS transform moves each one */}
          {stars.map((s, i) => (
            <circle key={i} r={s.r} style={starStyle(s)} />
          ))}

          {/* Constellation lines joining the column tops (they "draw" in) */}
          <polyline
            points={lines}
            fill="none"
            stroke="#9cc8ef"
            strokeOpacity={0.5}
            strokeWidth={1.5}
            pathLength={1}
            strokeDasharray={1}
            style={{ strokeDashoffset: `calc(1 - ${ramp(0.7, 0.15)})` }}
          />

          {/* Bell curve */}
          <path
            d={curve}
            fill="none"
            strokeWidth={3}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            style={{ stroke: "var(--accent)", strokeDashoffset: `calc(1 - ${ramp(0.8, 0.18)})` }}
          />

          {/* Mean marker */}
          <text
            x={W / 2}
            y={BASELINE + 34}
            textAnchor="middle"
            className="fill-star font-mono text-[22px]"
            style={{ opacity: ramp(0.85, 0.1) }}
          >
            μ
          </text>
        </svg>
      </div>
    </section>
  );
}
