import { type CSSProperties, type ReactNode, useState } from "react";
import type { PaintKey } from "../plan3d-paint-i18n";
import type { Finish, Flooring } from "./slots";
import { PALETTES, type PaletteName, SWATCHES } from "./paint";

// The colors of the 3D house in its editor: what can be painted, one button each, and the colors under them.

export interface PaintRow { id: string; label: string; /** The color it has on the house, when it isn't the one it was drawn with. */ color?: string; /** Somebody chose it here. */ own: boolean; /** The color it has when nobody chooses one, as in the render. */ hue?: string; /** What it can be made of, and what somebody chose. */ finishes?: readonly (Finish | Flooring)[]; finish?: string }

export function Paints({ c, onFinish, onPick, rows, title }: { c: (key: PaintKey) => string; onFinish?: (id: string, finish: string | undefined) => void; onPick: (id: string, color: string | undefined) => void; rows: PaintRow[]; title?: ReactNode }) {
  const [wanted, setWanted] = useState(rows[0]?.id);
  const now = rows.find((row) => row.id === wanted) ?? rows[0];
  if (!now) return null;
  const free = Boolean(now.color && !SWATCHES.includes(now.color));
  return <div className="p3-paints">{title}
    <div className="p3-chips p3-chips--wrap" role="group">{rows.map((row) => <button aria-pressed={row.id === now.id} key={row.id} onClick={() => setWanted(row.id)} type="button">{((color) => <i data-none={!color || undefined} style={color ? { background: color } : undefined} />)(row.color ?? row.hue)}{row.label}</button>)}</div>
    <div aria-label={now.label} className="p3-car__colors p3-paints__colors" key={now.id} role="radiogroup">
      <button aria-checked={!now.own} className="p3-paints__none" onClick={() => onPick(now.id, undefined)} role="radio" type="button">{now.hue && <i style={{ background: now.hue }} />}{c("original")}</button>
      {SWATCHES.map((color) => <button aria-checked={now.own && color === now.color} aria-label={color} key={color} onClick={() => onPick(now.id, color)} role="radio" style={{ background: color }} type="button" />)}
      <label className="hd-car-color" data-on={(free && now.own) || undefined} style={free ? { background: now.color } : undefined} title={c("other")}><input aria-label={c("other")} onChange={(event) => onPick(now.id, event.target.value)} type="color" value={now.color ?? now.hue ?? "#c39a6b"} /></label>
    </div>
    {onFinish && now.finishes && now.finishes.length > 0 && <><h3 className="p3-sub">{c("material")}</h3>
      <div aria-label={`${c("material")}: ${now.label}`} className="p3-finishes" key={`${now.id}-of`} role="radiogroup" style={{ "--hue": now.color ?? now.hue } as CSSProperties}>
        <button aria-checked={!now.finish} onClick={() => onFinish(now.id, undefined)} role="radio" type="button">{c("original")}</button>
        {now.finishes.map((finish) => <button aria-checked={finish === now.finish} key={finish} onClick={() => onFinish(now.id, finish)} role="radio" type="button"><i data-of={finish} />{c(`f_${finish}`)}</button>)}
      </div></>}
  </div>;
}

/** Whole sets of colors for the house. */
export function Palettes({ c, chosen, onPick }: { c: (key: PaintKey) => string; chosen?: PaletteName; onPick: (name: PaletteName | undefined) => void }) {
  return <><h3 className="p3-sub">{c("sets")}</h3>
    <div className="p3-palettes" role="group">{(Object.keys(PALETTES) as PaletteName[]).map((name) => { const { fabric, floor, wall, wood } = PALETTES[name];
      return <button aria-pressed={name === chosen} key={name} onClick={() => onPick(name === chosen ? undefined : name)} type="button"><i style={{ "--a": wall, "--b": floor, "--c": wood, "--d": fabric } as CSSProperties} />{c(`p_${name}`)}</button>; })}</div>
    <p className="p3-tip">{c("setsTip")}</p></>;
}
