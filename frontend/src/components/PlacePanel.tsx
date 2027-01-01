import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { TranslationKey } from "../i18n";
import { worldText } from "../plan3d-world-i18n";
import type { HomeDeckPlace } from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";
import { PlaceMap } from "./PlaceMap";

/** Settings, beside the choices of the 3D plan: the home in its street and from outside, off until somebody marks it on the map. */
export function PlacePanel({ hass, language, onChange, place, sub, t }: { /** Among the options of a menu item. */ sub?: boolean; hass: HomeAssistant; language?: string; onChange: (place: HomeDeckPlace) => void; place?: HomeDeckPlace | null; t: (key: TranslationKey) => string }) {
  const w = worldText(language);
  const box = useRef<HTMLDivElement>(null);
  const [marking, setMarking] = useState(false);
  const shell = box.current?.closest(".app-shell");
  return <div className={`st-quality st-place${sub ? " st-quality--sub" : ""}`} ref={box}>
    <div className="st-row"><span><b>{w("title")}</b><small>{w("hint")}</small></span>
      <input aria-label={w("title")} checked={Boolean(place?.on)} className="st-switch" onChange={(event) => { if (event.target.checked && !place) setMarking(true); else if (place) onChange({ ...place, on: event.target.checked }); }} type="checkbox" /></div>
    {place?.on && <div className="st-place__now"><span><HDIcon name="home" size={18} />{place.flat ? `${w("flat")} · ${place.flat.mine ? w("floorN", place.flat.mine) : w("ground")}` : w("house")}</span><button className="hd-pill" onClick={() => setMarking(true)} type="button">{w("change")}</button></div>}
    <p>{w("note")}</p>
    {marking && shell && createPortal(<PlaceMap hass={hass} language={language} onClose={() => setMarking(false)} onDone={(next) => { setMarking(false); onChange(next); }} place={place} t={t} />, shell)}
  </div>;
}
