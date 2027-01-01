import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { TranslationKey } from "../i18n";
import { worldText } from "../plan3d-world-i18n";
import { findPlace, MAP_CREDIT, mapsOf, type FoundPlace } from "../plan3d/maps";
import type { MapState, PlaceMap as Map } from "../plan3d/world/picker";
import type { HomeDeckPlace } from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";
import { HDSegmented } from "./HDSelect";

const MOST = 80;

/** The map where the home is marked, for the 3D plan seen from outside: the map moves under a pin, by hand or by
 * an address, and it asks whether the home is a house or a floor of a building. */
export function PlaceMap({ hass, language, onClose, onDone, place, t }: { hass: HomeAssistant; language?: string; onClose: () => void; onDone: (place: HomeDeckPlace) => void; place?: HomeDeckPlace | null; t: (key: TranslationKey) => string }) {
  const w = worldText(language);
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<Map | null>(null);
  const live = useRef(hass);
  live.current = hass;
  const [state, setState] = useState<MapState>({ ready: false, failed: false, floors: 0 });
  const [broken, setBroken] = useState(0);
  const [flat, setFlat] = useState(Boolean(place?.flat));
  const [floors, setFloors] = useState(place?.flat?.floors ?? 10);
  const [mine, setMine] = useState(place?.flat?.mine ?? 5);
  /** Once somebody says how many floors there are, the map doesn't guess any more. */
  const [chosen, setChosen] = useState(Boolean(place?.flat));
  const [words, setWords] = useState("");
  const [hits, setHits] = useState<FoundPlace[] | "finding" | "none" | "failed" | null>(null);

  useEffect(() => {
    let gone = false;
    const { latitude, longitude } = live.current.config ?? {};
    const known = place ?? (latitude != null && longitude != null ? { lat: latitude, lon: longitude } : null);
    void import("../plan3d/scene").then(({ PlaceMap }) => {
      if (gone || !canvas.current) return;
      map.current = new PlaceMap(canvas.current, mapsOf(() => live.current), known ?? { lat: 20, lon: 0 }, Boolean(known), setState);
    }).catch(() => { if (!gone) setState((now) => ({ ...now, failed: true })); });
    return () => { gone = true; map.current?.dispose(); map.current = null; };
  }, [broken]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { event.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", close, true);
    return () => window.removeEventListener("keydown", close, true);
  }, [onClose]);
  // The map knows the height of some buildings: that is the first guess.
  useEffect(() => { if (flat && !chosen && state.floors > 1) { const now = Math.min(MOST, state.floors - 1); setFloors(now); setMine((one) => Math.min(one, now)); } }, [flat, chosen, state.floors]);

  // On a phone the map ends where the choices begin, so the pin is always in sight.
  const box = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const { current } = end;
    if (!current) return;
    const watcher = new ResizeObserver(() => box.current?.style.setProperty("--end", `${current.offsetHeight + 10}px`));
    watcher.observe(current);
    return () => watcher.disconnect();
  }, []);

  const search = (event: FormEvent) => {
    event.preventDefault();
    const what = words.trim();
    if (what.length < 2) return;
    (document.activeElement as HTMLElement | null)?.blur?.();
    setHits("finding");
    findPlace(hass, what, language).then((list) => setHits(list.length > 0 ? list : "none"), () => setHits("failed"));
  };
  const setAll = (by: number) => { setChosen(true); setFloors((now) => { const next = Math.min(MOST, Math.max(1, now + by)); setMine((one) => Math.min(one, next)); return next; }); };
  const done = () => {
    const { current } = map;
    if (!current) return;
    // Too far up to mean one house: the first tap only comes closer.
    if (!current.close) { current.jump(current.spot.lat, current.spot.lon); return; }
    const { lat, lon } = current.spot;
    onDone({ on: true, lat, lon, ...(flat ? { flat: { floors, mine } } : {}) });
  };

  return <div aria-label={w("mark")} aria-modal="true" className="hd-place" ref={box} role="dialog">
    <canvas ref={canvas} />
    <svg aria-hidden="true" className="hd-place__pin" viewBox="0 0 48 60"><path d="M24 2a21 21 0 0 0-21 21c0 15 21 35 21 35s21-20 21-35A21 21 0 0 0 24 2Z" fill="#ff9d2e" /><circle cx="24" cy="23" fill="#fff" r="8" /></svg>
    <div className="hd-place__top">
      <form onSubmit={search}><input aria-label={w("place")} autoComplete="off" enterKeyHint="search" onChange={(event) => setWords(event.target.value)} placeholder={w("place")} type="search" value={words} /><button type="submit">{w("find")}</button></form>
      {hits && <div className="hd-place__hits" role="status">{typeof hits === "string" ? <p>{w(hits === "finding" ? "finding" : hits === "none" ? "none" : "findFailed")}</p>
        : hits.map((hit, i) => <button key={i} onClick={() => { map.current?.jump(hit.lat, hit.lon); setHits(null); }} type="button">{hit.name}</button>)}</div>}
    </div>
    <div className="hd-place__near"><button aria-label={w("closer")} onClick={() => map.current?.near(0.8)} type="button"><HDIcon name="plus" size={22} /></button><button aria-label={w("wider")} onClick={() => map.current?.near(-0.8)} type="button"><HDIcon name="minus" size={22} /></button></div>
    {!state.ready && <div className="hd-place__blank" role="status"><p>{w(state.failed ? "failed" : "loading")}</p>{state.failed && <button onClick={() => { if (map.current) map.current.retry(); else { setState({ ready: false, failed: false, floors: 0 }); setBroken(broken + 1); } }} type="button">{w("retry")}</button>}</div>}
    <div className="hd-place__end" ref={end}>
      <p>{w(flat ? "dragFlat" : "dragHouse")}</p>
      <HDSegmented ariaLabel={w("title")} onChange={(next) => setFlat(next === "flat")} options={[{ value: "house", label: w("house") }, { value: "flat", label: w("flat") }]} value={flat ? "flat" : "house"} />
      {flat && <div className="hd-place__floors">
        <Count label={w("floors")} less={w("fewer")} more={w("more")} onStep={setAll} text={String(floors)} />
        <Count label={w("mine")} less={w("lower")} more={w("higher")} onStep={(by) => { setChosen(true); setMine((now) => Math.min(floors, Math.max(0, now + by))); }} text={mine ? w("floorN", mine) : w("ground")} />
      </div>}
      <div className="hd-place__go"><button onClick={onClose} type="button">{t("cancel")}</button><button className="hd-place__ok" onClick={done} type="button">{w("here")}</button></div>
    </div>
    <small className="hd-place__credit">{MAP_CREDIT}</small>
  </div>;
}

/** Held down, it goes on counting. */
function Count({ label, less, more, onStep, text }: { label: string; less: string; more: string; onStep: (by: number) => void; text: string }) {
  const timer = useRef<number | undefined>(undefined);
  const step = useRef(onStep);
  step.current = onStep;
  const ran = useRef(false);
  const stop = () => window.clearTimeout(timer.current);
  useEffect(() => stop, []);
  const button = (by: number, name: string, icon: "plus" | "minus") => <button aria-label={name} onClick={() => { if (!ran.current) onStep(by); ran.current = false; }} onPointerCancel={stop} onPointerDown={() => {
    ran.current = false; stop();
    const run = () => { ran.current = true; step.current(by); timer.current = window.setTimeout(run, 90); };
    timer.current = window.setTimeout(run, 450);
  }} onPointerLeave={stop} onPointerUp={stop} type="button"><HDIcon name={icon} size={18} /></button>;
  return <div><small>{label}</small><span>{button(-1, less, "minus")}<b>{text}</b>{button(1, more, "plus")}</span></div>;
}
