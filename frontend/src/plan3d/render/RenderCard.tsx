import type { CSSProperties } from "react";
import { renderText } from "../../plan3d-render-i18n";
import { Icon } from "../Controls";
import { stopRender, type RenderJob } from "./job";

export type RenderState = "none" | "changed" | "street" | "fresh";

/** Offers to make the render of the house, and tells how it is going. */
export function RenderCard({ close, floorName, full, job, language, onClose, onMake, outside, state }: { close: string; floorName?: string; /** The four sides have a render of the house as it is. */ full: boolean; job: RenderJob | null; language?: string; onClose: () => void; onMake: (all: boolean) => void; /** The outside is made too. */ outside: boolean; state: RenderState }) {
  const r = renderText(language);
  if (job && !job.problem) {
    const done = Math.min(0.99, (job.at + job.done) / job.sides.length);
    return <section className="p3-invite p3-invite--render" role="status"><div>
      <b>{r("going")}{floorName ? `, ${floorName}` : ""}<em>{Math.floor(done * 100)}%</em></b>
      <i className="p3-invite__bar" style={{ "--done": done } as CSSProperties} />
      <p>{job.sides.length > 1 && `${r("step", Math.min(job.sides.length, job.at + 1), job.sides.length)}. `}{r("stay")}</p>
    </div><button className="p3-invite__soft" onClick={stopRender} type="button">{r("stop")}</button></section>;
  }
  const problem = job?.problem;
  return <section className="p3-invite p3-invite--render" role="status"><div>
    <b>{problem ? r(problem === "keep" ? "unkept" : "failed") : r(state)}</b>{!problem && <p>{r(outside ? "longer" : "time")}</p>}
    <span className="p3-invite__two">{problem ? <button className="p3-invite__go" onClick={() => onMake(job!.sides.length > 1)} type="button">{r("retry")}</button> : <><button className="p3-invite__go" onClick={() => onMake(false)} type="button">{r(state === "fresh" ? "againOne" : "make")}</button><button className="p3-invite__soft" onClick={() => onMake(true)} type="button">{r(state === "fresh" && full ? "againAll" : "all")}</button></>}</span>
  </div><button aria-label={close} className="p3-invite__close" onClick={onClose} type="button"><Icon name="close" size={18} /></button></section>;
}
