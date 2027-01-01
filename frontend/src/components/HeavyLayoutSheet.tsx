import { useEffect, useState } from "react";
import type { TranslationKey } from "../i18n";
import { heavyText } from "../plan3d-heavy-i18n";
import type { HomeDeckPlanQuality } from "../types/config";
import { HDIcon } from "./HDIcon";
import { PlanQuality } from "./PlanQuality";

interface HeavyLayoutSheetProps {
  language?: string;
  onApply: (quality: HomeDeckPlanQuality) => void;
  onClose: () => void;
  /** Opens Settings → This device. Left out during the first setup, where that screen doesn't exist yet. */
  onDevice?: () => void;
  t: (key: TranslationKey) => string;
}

/** Ready for the keyboard, without scrolling past the text above it. */
const ready = (button: HTMLButtonElement | null) => button?.focus({ preventScroll: true });

/** Asked before the 3D plan becomes the layout of every device. After a "no", it shows how to use it on just one. */
export function HeavyLayoutSheet({ language, onApply, onClose, onDevice, t }: HeavyLayoutSheetProps) {
  const [refused, setRefused] = useState(false);
  const [quality, setQuality] = useState<HomeDeckPlanQuality>("auto");
  const say = heavyText(language);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  return <div aria-labelledby="hd-heavy-title" aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
    <section className="hd-sheet hd-pro hd-heavy" key={refused ? "where" : "ask"}>
      <header className="hd-pro__header">
        <span className="hd-pro__mark"><HDIcon name={refused ? "tablet" : "plan"} size={22} /></span>
        <div><span className="eyebrow">{t("viewPlan3d")}</span><h2 id="hd-heavy-title">{say(refused ? "whereTitle" : "title")}</h2></div>
        <button aria-label={t("close")} className="hd-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </header>
      {refused ? <>
        <p>{say(onDevice ? "where" : "whereSetup")}</p>
        <ol className="hd-heavy__path">{(["settings", "sectionDevice", "deviceLayout", "viewPlan3d"] as const).map((key) => <li key={key}>{t(key)}</li>)}</ol>
        <p>{say("note")}</p>
        <div className="hd-heavy__actions">
          {onDevice && <button className="hd-pill" onClick={onDevice} type="button">{say("go")}</button>}
          <button ref={ready} className="hd-detail__primary" onClick={onClose} type="button">{say("ok")}</button>
        </div>
      </> : <>
        <p>{say("why")}</p>
        <p className="hd-heavy__risk">{say("risk")}</p>
        <PlanQuality language={language} offer={["auto", "lite", "full"]} onChange={setQuality} value={quality} />
        <div className="hd-heavy__actions">
          <button className="hd-pill" onClick={() => onApply(quality)} type="button">{say("apply")}</button>
          <button ref={ready} className="hd-detail__primary" onClick={() => setRefused(true)} type="button">{say("no")}</button>
        </div>
      </>}
    </section>
  </div>;
}
