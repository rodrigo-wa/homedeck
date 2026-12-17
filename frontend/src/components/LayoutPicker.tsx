import type { TranslationKey } from "../i18n";
import { FREE_VIEW_MODES, usePlan } from "../plan";
import type { HomeDeckViewMode } from "../types/config";
import { HDIcon } from "./HDIcon";

export const VIEW_MODES: Array<{ id: HomeDeckViewMode; name: TranslationKey; description: TranslationKey }> = [
  { id: "grid", name: "viewGrid", description: "viewGridDescription" },
  { id: "sidebar", name: "viewSidebar", description: "viewSidebarDescription" },
  { id: "list", name: "viewList", description: "viewListDescription" },
  { id: "focus", name: "viewFocus", description: "viewFocusDescription" },
  { id: "kids", name: "viewKids", description: "viewKidsDescription" },
  { id: "photo", name: "viewPhoto", description: "viewPhotoDescription" },
  { id: "mobile", name: "viewMobile", description: "viewMobileDescription" },
  { id: "plan3d", name: "viewPlan3d", description: "viewPlan3dDescription" },
  { id: "stage", name: "viewStage", description: "viewStageDescription" },
];

/** Miniature drawing of each layout, so the choice is visual. */
export function Thumb({ mode }: { mode: HomeDeckViewMode }) {
  return <span className={`lp-thumb lp-thumb--${mode}`} aria-hidden="true">
    {mode === "grid" && <><b className="lp-line" /><span className="lp-grid">{Array.from({ length: 6 }, (_, i) => <i className={i < 2 ? "lp-on" : ""} key={i} />)}</span><b className="lp-dock" /></>}
    {mode === "sidebar" && <><span className="lp-side"><b /><i /><i /><i /><i /></span><span className="lp-main">{Array.from({ length: 4 }, (_, i) => <i className={i === 0 ? "lp-on" : ""} key={i} />)}</span></>}
    {mode === "list" && <><b className="lp-line" /><span className="lp-rows">{Array.from({ length: 5 }, (_, i) => <i className={i === 0 || i === 3 ? "lp-head" : ""} key={i}><em className={i === 1 ? "lp-sw lp-sw--on" : "lp-sw"} /></i>)}</span></>}
    {mode === "kids" && <><span className="lp-kids-sun" /><span className="lp-kids-cloud" /><span className="lp-kids-hill" /><span className="lp-kh"><b /><em /><em /></span><b className="lp-kt" /><span className="lp-kc"><i /><i /><i /></span><span className="lp-kg">{Array.from({ length: 10 }, (_, i) => <i key={i}><em /></i>)}</span><b className="lp-kd" /></>}
    {mode === "photo" && <><span className="lp-ph-photo"><b /><i /></span><span className="lp-ph-panel">{Array.from({ length: 6 }, (_, i) => <i className={i < 2 ? "lp-on" : ""} key={i} />)}</span></>}
    {mode === "mobile" && <span className="lp-mb"><b className="lp-mb-time" /><span className="lp-mb-dots"><i className="lp-on" /><i /><i /><i /></span><span className="lp-mb-cards"><i className="lp-on" /><i /><i /><i /></span><b className="lp-mb-island" /></span>}
    {mode === "plan3d" && <svg viewBox="0 0 128 80"><rect fill="#17123a" height="64" rx="10" width="108" x="10" y="8" /><path d="M44.5 26.5 82.5 47.8 56.3 62.5 18.3 41.2z" fill="#4a4189" /><path d="M18.3 41.2 56.3 62.5 56.3 64.1 18.3 42.8z" fill="#3a3275" /><path d="M82.5 47.8 56.3 62.5 56.3 64.1 82.5 49.4z" fill="#2c2560" /><path d="M44.5 28 64 38.9 40.4 52.1 20.9 41.2z" fill="#f4b36a" /><path d="M64 38.9 79.9 47.8 56.3 61 40.4 52.1z" fill="#7a6ad0" /><path d="M44.5 19 64 29.9 64 38.9 44.5 28z" fill="#ffd9a3" /><path d="M64 29.9 79.9 38.8 79.9 47.8 64 38.9z" fill="#a99cf0" /><path d="M44.5 19 20.9 32.2 20.9 41.2 44.5 28z" fill="#e9b679" /><path d="M68.1 34.4 75.8 38.7 75.8 42.5 68.1 38.2z" fill="#cfe3ff" /><path d="M44.5 17.5 82.5 38.8 81.2 39.5 44.5 19 19.6 32.9 18.3 32.2z" fill="#f1edff" /><path d="M18.3 32.2 19.6 32.9 19.6 41.9 18.3 41.2z" fill="#8f84cf" /><path d="M82.5 38.8 81.2 39.5 81.2 48.5 82.5 47.8z" fill="#7468b8" /><path d="M43.6 28.2 54.8 34.5 46 39.4 34.8 33.2z" fill="#fff6e6" /><path d="M34.8 33.2 46 39.4 46 42 34.8 35.8z" fill="#e2bd8d" /><path d="M54.8 34.5 46 39.4 46 42 54.8 37.1z" fill="#c99d69" /><path d="M43.6 27.1 46.3 28.6 37.4 33.5 34.8 32.1z" fill="#ffffff" /><path d="M34.8 32.1 37.4 33.5 37.4 34.6 34.8 33.2z" fill="#f0d9b8" /><path d="M46.3 28.6 37.4 33.5 37.4 34.6 46.3 29.7z" fill="#dcc09a" /><path d="M64 29.9 65.3 30.6 51.7 38.2 50.4 37.5z" fill="#f1edff" /><path d="M50.4 37.5 51.7 38.2 51.7 47.2 50.4 46.5z" fill="#8f84cf" /><path d="M65.3 30.6 51.7 38.2 51.7 47.2 65.3 39.6z" fill="#7468b8" /><path d="M66.6 40.9 75.5 45.9 71 48.4 62.2 43.4z" fill="#ff9fcf" /><path d="M62.2 43.4 71 48.4 71 50.8 62.2 45.8z" fill="#c76aa8" /><path d="M75.5 45.9 71 48.4 71 50.8 75.5 48.3z" fill="#a9528f" /><path d="M58.1 47.2 64.6 50.8 59.8 53.5 53.4 49.8z" fill="#d8d0ff" /><path d="M53.4 49.8 59.8 53.5 59.8 55.1 53.4 51.4z" fill="#9a8de0" /><path d="M64.6 50.8 59.8 53.5 59.8 55.1 64.6 52.4z" fill="#8073cb" /><rect fill="#8d80dc" height="40" rx="5" width="10" x="5" y="20" /><path d="M8 27h4M8 30h4" stroke="#fff" strokeLinecap="round" strokeWidth="1.2" /><circle cx="10" cy="40" fill="#fff" r="1.5" /><circle cx="10" cy="47" fill="#fff" opacity=".55" r="1.5" /><circle cx="10" cy="54" fill="#fff" opacity=".55" r="1.5" /><rect fill="#6a5dbd" height="48" rx="6" width="30" x="92" y="16" /><rect fill="#fff" height="2.4" opacity=".9" rx="1.2" width="13" x="97" y="22" /><circle cx="107" cy="40" fill="#332b6e" r="8.5" /><path d="M101 46A8.5 8.5 0 0 1 107 31.5" fill="none" stroke="#7fb0ff" strokeLinecap="round" strokeWidth="2.4" /><path d="M107 31.5A8.5 8.5 0 0 1 113 46" fill="none" stroke="#ffb070" strokeLinecap="round" strokeWidth="2.4" /><circle cx="107" cy="40" fill="#fff" r="2" /><rect fill="#fff" height="2.4" opacity=".3" rx="1.2" width="20" x="97" y="56" /><rect fill="#fff" height="2.4" rx="1.2" width="13" x="97" y="56" /></svg>}
    {mode === "stage" && <svg viewBox="0 0 128 80"><rect fill="#17123a" height="64" rx="10" width="108" x="10" y="8" /><rect fill="#6a5fb5" height="42" rx="5" width="9" x="5" y="19" /><rect fill="#463f80" height="23" rx="5" width="57" x="19" y="18" /><rect fill="#f4edd9" height="14" rx="3.500" width="24" x="22" y="24" /><rect fill="#7d76ad" height="14" rx="3.500" width="11" x="49" y="24" /><rect fill="#7d76ad" height="14" rx="3.500" width="11" x="62" y="24" /><rect fill="#f4edd9" height="14" rx="3.500" width="11" x="22" y="46" /><rect fill="#5f5890" height="14" rx="3.500" width="11" x="35" y="46" /><rect fill="#5f5890" height="14" rx="3.500" width="24" x="49" y="46" /><rect fill="#5c52a6" height="50" rx="7" width="31" x="82" y="15" /><circle cx="97.500" cy="38" fill="none" r="9" stroke="#f4b36a" strokeWidth="3" /><path d="M97.500 29a9 9 0 0 0-9 9" fill="none" stroke="#8fb4ff" strokeWidth="3" /><rect fill="#f1edff" height="2.500" rx="1.200" width="19" x="88" y="55" /></svg>}
    {mode === "focus" && <><span className="lp-hero"><b /><strong /><em /></span><span className="lp-dots"><i className="lp-on" /><i /><i /></span></>}
  </span>;
}

interface LayoutPickerProps {
  onChange: (mode: HomeDeckViewMode) => void;
  t: (key: TranslationKey) => string;
  value: HomeDeckViewMode;
}

export function LayoutPicker({ onChange, t, value }: LayoutPickerProps) {
  const plan = usePlan();
  const locked = (mode: HomeDeckViewMode) => !plan.pro && !FREE_VIEW_MODES.includes(mode);
  return <div className="lp-options" role="radiogroup" aria-label={t("viewMode")}>
    {VIEW_MODES.map((mode) => <button aria-checked={value === mode.id} className="lp-option" key={mode.id} onClick={() => (locked(mode.id) ? plan.upsell("feature") : onChange(mode.id))} role="radio" type="button">
      <Thumb mode={mode.id} />
      <span className="lp-copy"><b>{t(mode.name)}</b><small>{t(mode.description)}</small></span>
      {value === mode.id && <span className="lp-check"><HDIcon name="check" size={14} /></span>}
      {locked(mode.id) && <span className="lp-pro"><HDIcon name="lock" size={12} />Pro</span>}
    </button>)}
  </div>;
}
