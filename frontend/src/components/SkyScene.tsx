import type { CSSProperties } from "react";
import type { Sky } from "../sky";

// The "Live sky" background (Settings → Appearance → Background): the sky over the home right now.
// Behind the cards and never in the way of a tap; it moves only with the animated background on, and
// stays still for people who ask for less motion. Motion and colors live in theme-sky.ts.

// Fixed scatters (no randomness), so the sky is the same on every screen and every visit.
const noise = (seed: number) => { const value = Math.sin(seed * 12.9898) * 43758.5453; return value - Math.floor(value); };
const STARS = Array.from({ length: 70 }, (_, index) => ({ x: noise(index + 1) * 100, y: noise(index + 101) * 60, r: index % 6 === 0 ? 1.6 : index % 3 === 0 ? 1.1 : 0.7, delay: (index % 9) * 0.5 }));
const DROPS = Array.from({ length: 90 }, (_, index) => ({ x: (index * 41.3) % 100, delay: ((index * 0.137) % 1.2).toFixed(2), speed: (0.55 + ((index * 7) % 5) * 0.08).toFixed(2), length: 14 + ((index * 3) % 4) * 6 }));
const FLAKES = Array.from({ length: 70 }, (_, index) => ({ x: (index * 53.7) % 100, delay: ((index * 0.61) % 9).toFixed(2), speed: (7 + (index % 5) * 1.6).toFixed(1), size: 3 + (index % 4) * 1.5 }));
const CLOUD_COUNT: Record<Sky["weather"], number> = { clear: 2, partly: 5, cloudy: 8, rain: 8, storm: 9, snow: 7, fog: 4 };

export function SkyScene({ sky }: { sky: Sky }) {
  const { phase, weather } = sky;
  const clouds = CLOUD_COUNT[weather];
  return <div aria-hidden="true" className={`sk-scene sk--${phase} sk-w--${weather}`} style={{ "--sk-x": `${sky.x * 100}%`, "--sk-y": `${sky.y * 100}%` } as CSSProperties}>
    <i className="sk-sky" />
    {(phase !== "day") && <svg className="sk-stars" preserveAspectRatio="none" viewBox="0 0 100 100">{STARS.map((star, index) => <circle cx={star.x} cy={star.y} key={index} r={star.r / 6} style={{ animationDelay: `${star.delay}s` }} />)}</svg>}
    {phase === "night" ? <i className="sk-moon" /> : <i className="sk-sun" />}
    <div className="sk-clouds">{Array.from({ length: clouds }, (_, index) => <i className="sk-cloud" key={index} style={{ "--c-top": `${6 + ((index * 23) % 44)}%`, "--c-scale": (0.7 + ((index * 37) % 10) / 12).toFixed(2), "--c-speed": `${70 + ((index * 29) % 60)}s`, "--c-delay": `${-((index * 17) % 90)}s` } as CSSProperties} />)}</div>
    <SkyFall weather={weather} />
    <svg className="sk-hills" preserveAspectRatio="none" viewBox="0 0 1600 200">
      <path className="sk-hill sk-hill--back" d="M0 120C220 60 420 90 640 70S1050 30 1260 80 1600 60 1600 60V200H0Z" />
      <path className="sk-hill sk-hill--front" d="M0 160C260 120 520 170 800 140S1300 110 1600 150V200H0Z" />
    </svg>
    <i className="sk-shade" />
  </div>;
}

/** What falls or drifts: fog, rain, snow and the flashes of a storm. */
export function SkyFall({ weather }: { weather: Sky["weather"] }) {
  const wet = weather === "rain" || weather === "storm";
  return <>
    {weather === "fog" && <><i className="sk-fog" /><i className="sk-fog sk-fog--2" /></>}
    {wet && <div className="sk-rain">{DROPS.map((drop, index) => <i key={index} style={{ left: `${drop.x}%`, height: drop.length, animationDelay: `${drop.delay}s`, animationDuration: `${drop.speed}s` }} />)}</div>}
    {weather === "snow" && <div className="sk-snow">{FLAKES.map((flake, index) => <i key={index} style={{ left: `${flake.x}%`, width: flake.size, height: flake.size, animationDelay: `-${flake.delay}s`, animationDuration: `${flake.speed}s` }} />)}</div>}
    {weather === "storm" && <i className="sk-flash" />}
  </>;
}
