import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import type { HassEntity } from "../types/home-assistant";

// The pieces of the 3D plan's panel: its thin icons, the colors of light, the round control and the bars.

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const PATHS = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  lamp: <><path d="M12 3v3M4.5 14a7.5 7.5 0 0 1 15 0z" fill="currentColor" /><path d="M9.5 17a2.6 2.6 0 0 0 5 0z" fill="currentColor" /></>,
  wind: <path d="M3 9h10.5a2.5 2.5 0 1 0-2.4-3.2M3 13h15a2.6 2.6 0 1 1-2.5 3.4M3 17h8a2 2 0 1 1-1.9 2.6" />,
  blind: <><path d="M4 4.500h16M6 4.500v10h12v-10M6 8h12M6 11.300h12" /><path d="M12 14.500v4.500M10.500 19h3" /></>,
  music: <><circle cx="7" cy="17.5" r="2.5" /><circle cx="17" cy="15.5" r="2.5" /><path d="M9.5 17.5V6.5l10-2v11" /></>,
  grid: <><rect height="6" rx="1.6" width="6" x="4.5" y="4.5" /><rect height="6" rx="1.6" width="6" x="13.5" y="4.5" /><rect height="6" rx="1.6" width="6" x="4.5" y="13.5" /><rect height="6" rx="1.6" width="6" x="13.5" y="13.5" /></>,
  home: <path d="M4 11.5 12 5l8 6.500V19a1 1 0 0 1-1 1h-4.500v-5h-5v5H5a1 1 0 0 1-1-1z" />,
  bulb: <><path d="M12 3.500a6 6 0 0 0-3.600 10.800c.7.600 1.100 1.200 1.100 2.200h5c0-1 .4-1.600 1.100-2.200A6 6 0 0 0 12 3.500z" fill="currentColor" /><path d="M10 19.500h4" /></>,
  sun: <><circle cx="12" cy="12" r="3.800" /><path d="M12 4v1.500M12 18.500V20M4 12h1.500M18.500 12H20M6.300 6.300l1.100 1.100M16.600 16.600l1.100 1.100M17.700 6.300l-1.100 1.100M7.400 16.600l-1.100 1.100" /></>,
  moon: <path d="M19 14.500A7.500 7.500 0 0 1 9.500 5a7.500 7.500 0 1 0 9.500 9.500z" />,
  drop: <path d="M12 4s6 6.200 6 10a6 6 0 0 1-12 0c0-3.800 6-10 6-10z" />,
  power: <path d="M12 4v8M7.300 6.800a7.200 7.200 0 1 0 9.400 0" />,
  gear: <path d="m12 2.800 2 .4.600 2 1.700 1 2-.6 1.400 1.600-.8 2v1.900l1.500 1.500-.8 2-2.100.3-1.300 1.400.1 2.100-1.900.9-1.600-1.300h-1.600l-1.600 1.300-1.900-.9.100-2.100-1.300-1.400-2.100-.3-.8-2 1.500-1.500V9.200l-.8-2 1.400-1.600 2 .6 1.700-1 .6-2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" fill="currentColor" fillRule="evenodd" stroke="none" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  up: <path d="m6 15 6-6 6 6" />,
  stop: <rect fill="currentColor" height="9" rx="1.500" width="9" x="7.500" y="7.500" />,
  bolt: <path d="M13.500 2.500 5 13.500h6L10 21.500l9-11.500h-6.500z" fill="currentColor" stroke="none" />,
  heat: <path d="M10 13.500V6a2 2 0 1 1 4 0v7.500a4 4 0 1 1-4 0zM12 9v7" />,
  plus: <path d="M12 6v12M6 12h12" />,
  minus: <path d="M6 12h12" />,
  more: <path d="M6 12h.01M12 12h.01M18 12h.01" strokeWidth="2.600" />,
  pencil: <path d="m5 19 1-4L15.500 5.500a1.800 1.800 0 0 1 2.600 0l.4.4a1.800 1.800 0 0 1 0 2.600L9 18z" />,
  check: <path d="m5.500 12.500 4.500 4.500 9-10" />,
  close: <path d="m6.500 6.500 11 11M17.500 6.500l-11 11" />,
  search: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>,
  zoomIn: <><circle cx="11" cy="11" r="7" /><path d="M11 8v6M8 11h6M16.500 16.500 20 20" /></>,
  zoomOut: <><circle cx="11" cy="11" r="7" /><path d="M8 11h6M16.500 16.500 20 20" /></>,
  play: <path d="M8 5.500v13l10.500-6.500z" fill="currentColor" />,
  pause: <path d="M8 6v12M16 6v12" strokeWidth="3" />,
  next: <path d="M6 6v12l9-6zM18 6v12" fill="currentColor" />,
  undo: <path d="M8.500 5 4.500 9l4 4M5 9h9.500a5 5 0 0 1 0 10H9" />,
  camera: <><path d="M4 8.500h3.500L9 6h6l1.500 2.500H20v10H4z" /><circle cx="12" cy="13.200" r="3.200" /></>,
  turn: <path d="M19 12a7 7 0 1 1-2.300-5.200M17.500 3v4.200h-4.200" />,
  copy: <><rect height="11" rx="2" width="11" x="8.500" y="8.500" /><path d="M15.500 5.500a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1" /></>,
  trash: <path d="M5 7.500h14M9.500 7V4.500h5V7M7 7.500l.8 12h8.400l.8-12M10.500 11v5M13.500 11v5" />,
  door: <><path d="M6.500 20V4.500h11V20M4 20h16" /><path d="M14.500 12.500v.01" strokeWidth="2.400" /></>,
  window: <path d="M5 4.500h14v13H5zM12 4.500v13M5 11h14M3.500 20h17" />,
  passage: <path d="M3 5h5v14H3M21 5h-5v14h5M10.500 12h3" />,
  wall: <path d="M4 6h16v12H4zM4 10h16M4 14h16M10 6v4M15 10v4M10 14v4" />,
  halfwall: <path d="M4 12h16v7H4zM4 15.500h16M10 12v3.500M14 15.500V19M4 6v3M20 6v3" />,
  bars: <path d="M3.500 7h17M3.500 17.500h17M5 7v12.500M8.500 7v10.500M12 7v10.500M15.500 7v10.500M19 7v12.500" />,
  rails: <path d="M5 5.500v14M19 5.500v14M5 7h14M5 10.500h14M5 14h14M5 17.500h14" />,
  picket: <path d="M4 19.500V8l2-2.500L8 8v11.500zM10 19.500V8l2-2.500L14 8v11.500zM16 19.500V8l2-2.500L20 8v11.500zM8 11h2M14 11h2M8 16h2M14 16h2" />,
  boards: <path d="M4 5.500h16v3H4zM4 10.500h16v3H4zM4 15.500h16v3H4z" />,
  glass: <path d="M4 6v13.500M20 6v13.500M12 6v13.500M4 7h16M4 17h16M6.500 13l3-3M14.500 14l3-3" />,
  wire: <path d="M4 5v14.500M20 5v14.500M4 6h16M4 18h16M4 10l8 8M4 14l4 4M8 6l12 12M12 6l8 8M16 6l4 4M8 6l-4 4M12 6l-8 8M16 6 4 18M20 6 8 18M20 10l-8 8M20 14l-4 4" />,
  hedge: <path d="M4 19V10.500a2.500 2.500 0 0 1 4-2.500 3 3 0 0 1 4-1 3 3 0 0 1 4 1 2.500 2.500 0 0 1 4 2.500V19zM8 12.500v.01M12 11v.01M16 12.500v.01M10 15.500v.01M14 15.500v.01" />,
  flip: <path d="M12 4v16M9 7 4 17h5zM15 7l5 10h-5z" />,
  magic: <path d="m5 19 9-9M13 4.500v3M17.500 9h3M16.500 5.500l1.800-1.800M6.500 5v2.500M5.250 6.250h2.500M18 14v2.500M16.750 15.250h2.500" />,
  low: <path d="M5 10v4h3l4 3.500v-11L8 10zM15.500 10a3 3 0 0 1 0 4" />,
  high: <path d="M4 10v4h3l4 3.500v-11L7 10zM14.500 9.500a4 4 0 0 1 0 5M17.500 7a8 8 0 0 1 0 10" />,
} satisfies Record<string, ReactNode>;
export type PlanIcon = keyof typeof PATHS;
export const Icon = ({ name, size = 24 }: { name: PlanIcon; size?: number }) =>
  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" style={{ width: `calc(var(--p) * ${size})`, height: `calc(var(--p) * ${size})` }} viewBox="0 0 24 24">{PATHS[name]}</svg>;

/* ---------- the colors of light ---------- */

const STOPS: Array<[number, [number, number, number]]> = [[0, [104, 158, 255]], [0.38, [226, 232, 255]], [0.62, [255, 226, 194]], [1, [255, 150, 66]]];
/** A color temperature (0 the coldest, 1 the warmest) as the panel paints it. */
export function tempColor(t: number): string {
  const at = STOPS.findIndex(([stop]) => stop >= t);
  if (at <= 0) return `rgb(${STOPS[at === 0 ? 0 : 3][1].join(",")})`;
  const [a, from] = STOPS[at - 1]; const [b, to] = STOPS[at];
  return `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * ((t - a) / (b - a)))).join(",")})`;
}
export const hueColor = (hue: number, saturation = 92) => `hsl(${Math.round(hue)},92%,${Math.round(100 - clamp(saturation, 0, 100) * 0.37)}%)`;
export const warmth = (kelvin: number) => clamp((6500 - kelvin) / 4300);

const COLORFUL = new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]);
const num = (value: unknown): number | undefined => (typeof value === "number" && Number.isFinite(value) ? value : undefined);

/** What a lamp can do. */
export function lampCan(state?: HassEntity) {
  const modes = Array.isArray(state?.attributes.supported_color_modes) ? state.attributes.supported_color_modes.map(String) : [];
  return { color: modes.some((mode) => COLORFUL.has(mode)), temp: modes.includes("color_temp"), dim: modes.some((mode) => mode !== "onoff") || num(state?.attributes.brightness) != null };
}

/** Changes made on screen that the lamps have not reported yet. */
export interface LampPatch { on?: boolean; level?: number; kelvin?: number; hue?: number }
export interface LampNow { on: boolean; level: number; mode: "temp" | "color" | "plain"; kelvin: number; hue: number; saturation: number; color: string; light: string }

export function lampNow(state: HassEntity | undefined, patch?: LampPatch): LampNow {
  const attrs = state?.attributes;
  const on = patch?.on ?? state?.state === "on";
  const level = patch?.level ?? (num(attrs?.brightness) != null ? clamp(attrs!.brightness! / 255, 0.01) : on ? 1 : 0.6);
  const hs = Array.isArray(attrs?.hs_color) && attrs.hs_color.length === 2 ? attrs.hs_color.map(Number) : null;
  const reported = attrs?.color_mode && COLORFUL.has(String(attrs.color_mode)) && hs ? "color" : num(attrs?.color_temp_kelvin) != null || lampCan(state).temp ? "temp" : "plain";
  const mode = patch?.hue != null ? "color" : patch?.kelvin != null ? "temp" : reported;
  const kelvin = patch?.kelvin ?? num(attrs?.color_temp_kelvin) ?? 2900;
  const hue = patch?.hue ?? hs?.[0] ?? 30;
  const saturation = patch?.hue != null ? 92 : hs?.[1] ?? 92;
  const t = warmth(kelvin);
  const color = mode === "color" ? hueColor(hue, saturation) : tempColor(t);
  // As light on the lavender house a warm white needs more yellow, or it would look pink.
  const light = mode === "color" ? color : t < 0.5 ? color : `rgb(255,${Math.round(232 - (t - 0.5) * 88)},${Math.round(196 - (t - 0.5) * 190)})`;
  return { on, level, mode, kelvin, hue, saturation, color, light };
}

/* ---------- controls ---------- */

/** The round control: a ring to drag around and something in the middle. Without `onChange` there is nothing to drag. */
export function Dial({ children, kind, label, off, onChange, value = 0, text }: { children: ReactNode; kind: "temp" | "color" | "climate" | "media" | "plain"; label: string; off: boolean; onChange?: (value: number) => void; value?: number; text?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const read = (event: ReactPointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    const angle = (Math.atan2(event.clientX - r.left - r.width / 2, -(event.clientY - r.top - r.height / 2)) * 180) / Math.PI;
    onChange?.(clamp((clamp(angle, -135, 135) + 135) / 270));
  };
  const key = (event: KeyboardEvent) => {
    const by = { ArrowUp: 0.04, ArrowRight: 0.04, ArrowDown: -0.04, ArrowLeft: -0.04 }[event.key];
    if (by) { event.preventDefault(); onChange?.(clamp(value + by)); }
  };
  const angle = ((-135 + clamp(value) * 270) * Math.PI) / 180;
  return <div className={`p3-dial p3-dial--${kind}${off ? " p3-dial--off" : ""}${held ? " p3-dial--held" : ""}`} ref={box}>
    <i className="p3-dial__glow" /><i className="p3-dial__ring" />
    {onChange && <div aria-label={label} aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(value * 100)} aria-valuetext={text} className="p3-dial__grip" onKeyDown={key}
      onPointerCancel={() => setHeld(false)} onPointerDown={(event) => { try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ } setHeld(true); read(event); }}
      onPointerMove={(event) => { if (held) read(event); }} onPointerUp={() => setHeld(false)} role="slider" tabIndex={0}>
      <b style={{ left: `${50 + Math.sin(angle) * 50}%`, top: `${50 - Math.cos(angle) * 50}%` }} />
    </div>}
    {children}
  </div>;
}

export function Bar({ from, label, onChange, to, value }: { from: PlanIcon; label: string; onChange: (value: number) => void; to: PlanIcon; value: number }) {
  const at = Math.round(clamp(value) * 100);
  return <div className="p3-bar"><span><Icon name={from} size={20} /></span>
    <input aria-label={label} max={100} min={1} onChange={(event) => onChange(Number(event.target.value) / 100)} style={{ "--at": `${at}%` } as CSSProperties} type="range" value={at} />
    <span><Icon name={to} size={20} /></span></div>;
}

/** A window with its cover: drag the cover to where it should stop. `open` goes from 0 (closed) to 1. */
export function Shade({ label, moving, onChange, open }: { label: string; moving: boolean; onChange?: (open: number) => void; open: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<number | null>(null);
  const read = (event: ReactPointerEvent) => { const r = box.current!.getBoundingClientRect(); return clamp(1 - (event.clientY - r.top) / r.height); };
  const now = draft ?? open;
  const done = () => { if (draft != null) { onChange?.(draft); setDraft(null); } };
  const key = (event: KeyboardEvent) => {
    const by = { ArrowUp: 0.1, ArrowRight: 0.1, ArrowDown: -0.1, ArrowLeft: -0.1 }[event.key];
    if (by && onChange) { event.preventDefault(); onChange(clamp(open + by)); }
  };
  return <div aria-disabled={!onChange} aria-label={label} aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(now * 100)} className={`p3-window${onChange ? "" : " p3-window--fixed"}${draft != null ? " p3-window--held" : ""}${moving ? " p3-window--moving" : ""}`} onKeyDown={key}
    onPointerCancel={() => setDraft(null)} onPointerDown={onChange && ((event) => { try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ } setDraft(read(event)); })}
    onPointerMove={(event) => { if (draft != null) setDraft(read(event)); }} onPointerUp={done} ref={box} role="slider" tabIndex={onChange ? 0 : -1}>
    <i className="p3-window__view" /><i className="p3-window__shade" style={{ height: `${(1 - now) * 100}%` }} /><b>{Math.round(now * 100)}%</b>
  </div>;
}
