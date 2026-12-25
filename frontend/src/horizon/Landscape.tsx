import type { RefObject } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SkyFall } from "../components/SkyScene";
import { currentSky } from "../sky";
import type { HomeDeckConfig } from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";
import { blendScene, coverOf, paintLandscape, rgb, sceneGap, type Glass, type Rgb, type Scene, type Size } from "./paint";

/** The sky of now, or of a day or a night that never ends. */
function sceneOf(hass: HomeAssistant, config: HomeDeckConfig, look: "dark" | "light" | "sun"): Scene {
  const { weather } = currentSky(hass, config);
  const state = hass.states["sun.sun"]?.attributes; const now = new Date(); const hour = now.getHours() + now.getMinutes() / 60;
  const height = Number(state?.elevation); const azimuth = Number(state?.azimuth);
  const known = state?.elevation != null && Number.isFinite(height);
  const sun = look === "light" ? 30 : look === "dark" ? -20 : known ? height : 42 * Math.sin(((hour - 6) / 12) * Math.PI);
  const x = look !== "sun" ? 0.55 : known && state?.azimuth != null && Number.isFinite(azimuth) ? (azimuth - 80) / 200 : (hour - 6) / 12;
  const dawn = look !== "sun" ? 0 : typeof state?.rising === "boolean" ? Number(state.rising) : Number(hour < 12);
  return { sun, x: Math.min(1, Math.max(0, x)), dawn, cover: coverOf(weather), storm: Number(weather === "storm"), snow: Number(weather === "snow") };
}

const GLASS = ".hd-item, .hz-glass, :is(.device-tile, .widget-card):not(.hd-item *)";
const TURN_MS = 1500;
const ease = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2);

/** The landscape behind the whole page, as tall as the page, so what the cards show of it never has to be moved. */
export function Landscape({ config, hass, look, motion, screen, shift }: { config: HomeDeckConfig; hass: HomeAssistant; look: "dark" | "light" | "sun"; motion: boolean; screen: RefObject<HTMLElement | null>; /** Turns a little to another side: each room has its own view. */ shift: number }) {
  const root = useRef<HTMLDivElement>(null); const sky = useRef<HTMLCanvasElement>(null); const clouds = useRef<HTMLCanvasElement>(null); const hills = useRef<HTMLCanvasElement>(null);
  const goal = sceneOf(hass, config, look);
  const m = useRef({ now: goal, frame: 0, size: null as Size | null, glass: null as Glass | null, turn: 0 }).current;
  // A lit pane is white with some of the color chosen for the cards that are on.
  const pane = useRef<Rgb>([255, 255, 255]);
  pane.current = (/^#[0-9a-f]{6}$/i.test(config.accent_color) ? rgb(config.accent_color) : [255, 255, 255]).map((value) => 255 - (255 - value) * 0.4) as Rgb;
  const [stars, setStars] = useState(false);

  const shell = () => root.current?.closest<HTMLElement>(".app-shell");
  /** Every card shows the glass at its own place. */
  const align = () => {
    const page = screen.current;
    if (!page) return;
    for (const item of page.querySelectorAll<HTMLElement>(GLASS)) {
      let x = 0; let y = 0;
      for (let node: HTMLElement | null = item; node && node !== page; node = node.offsetParent as HTMLElement | null) { x += node.offsetLeft; y += node.offsetTop; }
      const key = `${x},${y}`;
      if (item.dataset.hz === key) continue;
      item.dataset.hz = key; item.style.setProperty("--hx", `${-x}px`); item.style.setProperty("--hy", `${-y}px`);
    }
  };
  const showGlass = (glass: Glass) => {
    const turn = ++m.turn; const pictures = [glass.dark, glass.lit].map((src) => { const picture = new Image(); picture.src = src; return picture; });
    const put = () => {
      if (turn !== m.turn) return;
      // The one before stays under it until the new one is on the screen, so no card is ever empty.
      const element = shell(); const old = m.glass; m.glass = glass;
      for (const kind of ["dark", "lit"] as const) element?.style.setProperty(`--hz-${kind}`, `url(${glass[kind]}), url(${(old ?? glass)[kind]})`);
    };
    Promise.all(pictures.map((picture) => picture.decode())).then(put, put);
  };
  const paint = (glass: boolean, moving = false) => {
    const page = screen.current;
    if (!page || !sky.current || !clouds.current || !hills.current || !root.current) return;
    const view = Math.round(window.innerHeight); const size = { width: page.offsetWidth, height: Math.max(view, page.offsetHeight), view };
    if (size.width < 2) return;
    m.size = size;
    root.current.style.height = `${size.height}px`;
    const made = paintLandscape({ sky: sky.current, clouds: clouds.current, hills: hills.current }, m.now, size, glass, pane.current, moving);
    if (!glass) return;
    // These reach every card, so they are not written in each frame of a sunset.
    const element = shell();
    element?.style.setProperty("--hz-tint", made.tint); element?.style.setProperty("--hz-w", `${size.width}px`); element?.style.setProperty("--hz-h", `${size.height}px`);
    if (made.glass) showGlass(made.glass);
    setStars(made.stars > 0.5);
  };

  // A new hour or weather: the sun travels there. The small steps of an ordinary minute are simply drawn.
  const key = [...Object.values(goal).map((value) => value.toFixed(2)), config.accent_color].join();
  const first = useRef(true);
  useLayoutEffect(() => {
    cancelAnimationFrame(m.frame);
    if (first.current || !motion || sceneGap(m.now, goal) < 0.05) { first.current = false; m.now = goal; paint(true); return; }
    const from = m.now; const start = performance.now(); let glazed = start;
    const step = (now: number) => {
      const at = Math.min(1, (now - start) / TURN_MS); m.now = blendScene(from, goal, ease(at));
      const glass = at === 1 || now - glazed > 280; if (glass) glazed = now;
      paint(glass, at < 1);
      if (at < 1) m.frame = requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  // The page grew, shrank or is another one; its cards were moved.
  const latest = useRef({ align, paint }); latest.current = { align, paint };
  useLayoutEffect(align);
  useEffect(() => {
    const page = screen.current;
    if (!page) return;
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const view = Math.round(window.innerHeight);
        if (!m.size || m.size.width !== page.offsetWidth || m.size.view !== view || m.size.height !== Math.max(view, page.offsetHeight)) latest.current.paint(true);
        latest.current.align();
      });
    };
    const sizes = new ResizeObserver(check); sizes.observe(page);
    const moves = new MutationObserver(check); moves.observe(page, { attributeFilter: ["class"], attributes: true, childList: true, subtree: true });
    window.addEventListener("resize", check);
    return () => { cancelAnimationFrame(frame); sizes.disconnect(); moves.disconnect(); window.removeEventListener("resize", check); };
  }); // Another page is another element: it watches the one that is there.
  useEffect(() => { const element = shell(); return () => { cancelAnimationFrame(m.frame); m.turn++; for (const name of ["--hz-dark", "--hz-lit", "--hz-tint", "--hz-w", "--hz-h"]) element?.style.removeProperty(name); }; }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const { weather } = currentSky(hass, config);
  return <div aria-hidden="true" className={`hz-land sk-w--${weather}`} ref={root} style={{ "--hz-shift": shift } as React.CSSProperties}>
    <canvas className="hz-sky" ref={sky} />
    {stars && <div className="hz-stars">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ left: `${(index * 37.7 + 6) % 97}%`, top: `${(index * 13.3 + 3) % 34}%`, animationDelay: `${-index * 0.7}s` }} />)}<b /></div>}
    <canvas className="hz-clouds" ref={clouds} />
    <canvas className="hz-hills" ref={hills} />
    <div className="hz-fall"><SkyFall weather={weather} /></div>
  </div>;
}
