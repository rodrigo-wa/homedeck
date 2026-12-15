import { qualityText } from "../plan3d-quality-i18n";
import type { HomeDeckPlanQuality } from "../types/config";

export const PLAN_QUALITIES: HomeDeckPlanQuality[] = ["auto", "full", "lite"];

/** Chooses how the 3D plan is drawn, with what each choice means. */
export function PlanQuality({ language, onChange, value }: { language?: string; onChange: (quality: HomeDeckPlanQuality) => void; value: HomeDeckPlanQuality }) {
  const say = qualityText(language);
  return <div aria-label={say("title")} className="hd-quality" role="radiogroup">
    {PLAN_QUALITIES.map((id) => <button aria-checked={value === id} key={id} onClick={() => onChange(id)} role="radio" type="button"><i /><span><b>{say(id)}</b><small>{say(`${id}Text`)}</small></span></button>)}
  </div>;
}
