import { qualityText, type QualityKey } from "../plan3d-quality-i18n";
import type { HomeDeckPlanQuality } from "../types/config";

export const PLAN_QUALITIES: HomeDeckPlanQuality[] = ["auto", "lite", "full", "render"];

/** Chooses how the 3D plan is drawn, with what each choice means. The Stage layout has its own words for them. */
export function PlanQuality({ language, offer = PLAN_QUALITIES, onChange, say = qualityText(language), value }: { language?: string; offer?: HomeDeckPlanQuality[]; say?: (key: QualityKey) => string; onChange: (quality: HomeDeckPlanQuality) => void; value: HomeDeckPlanQuality }) {
  return <div aria-label={say("title")} className="hd-quality" role="radiogroup">
    {offer.map((id) => <button aria-checked={value === id} key={id} onClick={() => onChange(id)} role="radio" type="button"><i /><span><b>{say(id)}</b><small>{say(`${id}Text`)}</small></span></button>)}
  </div>;
}
