import { useState } from "react";
import { companionText, type CompanionKey } from "../companion-i18n";
import type { TranslationKey } from "../i18n";
import { PetCanvas } from "../pet/PetCanvas";
import { dayKey, FREE_NEWS, forgetHabits, hasHabits, NEWS_GROUPS, type NewsKind } from "../pet/news";
import type { PetMood, PetName } from "../pet/pets";
import { Row, Switch } from "../screens/SettingsScreen";
import type { HomeDeckConfig, HomeDeckReminder } from "../types/config";
import { PET_NAMES } from "./Companion";
import { HDIcon } from "./HDIcon";
import { HDSegmented, HDSelect } from "./HDSelect";

const GROUPS = Object.entries(NEWS_GROUPS) as Array<[keyof typeof NEWS_GROUPS, readonly NewsKind[]]>;
const SHOWS: Record<NewsKind, PetMood> = { danger: "danger", open: "garage", bed: "bed", lights: "light", ac: "fan", laundry: "laundry", helper: "robot", battery: "battery", car: "car", plants: "plant", air: "window", solar: "sun", rain: "rain", cold: "cold", hot: "fan", morning: "sun", calendar: "calendar", todo: "todo", bins: "bin", dates: "party", arrive: "arrive", night: "night" };
const HINTS: Partial<Record<NewsKind, CompanionKey>> = { laundry: "laundryHint", lights: "h_lights", ac: "h_ac", morning: "h_morning", bed: "h_bed", calendar: "h_calendar", night: "sleepHint" };
const LIGHTS = [1, 2, 3, 4, 6, 8, 12];
const BEFORE = [10, 15, 30, 60, 120];
const AFTER = [2, 5, 10, 15, 30, 60];

/** Settings → Virtual assistant. */
export function CompanionPanel({ draft, language, onClock, onUpsell, pro, t, update }: { draft: HomeDeckConfig; language?: string; onClock: () => void; onUpsell: () => void; pro: boolean; t: (key: TranslationKey) => string; update: (patch: Partial<HomeDeckConfig>) => void }) {
  const say = companionText(language);
  const { companion } = draft;
  const set = (patch: Partial<HomeDeckConfig["companion"]>) => update({ companion: { ...companion, ...patch } });
  const [mood, setMood] = useState<PetMood>("idle");
  const [pictures, setPictures] = useState<Partial<Record<PetName, string>>>({});
  const pet: PetName = pro ? companion.pet : "deck";
  const name = companion.name || PET_NAMES[pet];
  const [learned, setLearned] = useState(hasHabits);
  const remind = (id: string, patch: Partial<HomeDeckReminder>) => set({ reminders: companion.reminders.map((item) => (item.id === id ? { ...item, ...patch } : item)) });
  // A Sunday, for the names of the days.
  const dayName = (day: number) => new Intl.DateTimeFormat(language, { weekday: "long" }).format(new Date(2023, 0, 1 + day));
  const days = [{ value: "daily", label: say("r_daily") }, { value: "weekdays", label: say("r_weekdays") }, { value: "weekend", label: say("r_weekend") }, ...[1, 2, 3, 4, 5, 6, 0].map((day) => ({ value: String(day), label: dayName(day) })), { value: "once", label: say("r_once") }];
  return <>
    <section className="st-panel">
      <h2>{say("title")}</h2><p>{say("description")}</p>
      <Row description={say("enableHint")} label={say("enable")}><Switch checked={companion.enabled} label={say("enable")} onChange={(enabled) => set({ enabled })} /></Row>
    </section>
    {companion.enabled && <>
      <section className="st-panel">
        <h2>{say("choose")}</h2>
        <div className="cp-show"><PetCanvas label={name} mood={mood} onPictures={setPictures} pet={pet} view={{ tall: mood === "rain" ? 4.4 : 3.5, wide: 4.6 }} /><span>{say("hello", { name })}</span></div>
        <div className="cp-pets" role="radiogroup">{(Object.keys(PET_NAMES) as PetName[]).map((one) => <button aria-checked={one === pet} key={one} onClick={() => { if (!pro && one !== "deck") onUpsell(); else set({ pet: one }); }} role="radio" type="button">
          {pictures[one] ? <img alt="" src={pictures[one]} /> : <i />}<span>{PET_NAMES[one]}</span>{!pro && one !== "deck" && <em><HDIcon name="lock" size={11} />Pro</em>}
        </button>)}</div>
        <div className="cp-try"><b>{say("see")}</b><div>{[...new Map(GROUPS.flatMap(([, kinds]) => kinds.map((kind) => [SHOWS[kind], kind] as const))).values()].map((kind) => <button aria-pressed={mood === SHOWS[kind]} className="hd-pill" key={kind} onClick={() => setMood((now) => (now === SHOWS[kind] ? "idle" : SHOWS[kind]))} type="button">{say(`n_${kind}` as CompanionKey)}</button>)}</div></div>
        <Row description={say("nameHint")} label={say("name")}><input aria-label={say("name")} className="st-input st-input--framed" maxLength={20} onChange={(event) => set({ name: event.target.value })} placeholder={PET_NAMES[pet]} value={companion.name} /></Row>
      </section>
      <section className="st-panel">
        <h2>{say("where")}</h2>
        <Row description={say("clockHint")} label={say("clock")}><Switch checked={companion.clock} label={say("clock")} onChange={(clock) => set({ clock })} /></Row>
        {companion.clock && !(pro && draft.screensaver.enabled) && <button className="cp-note" onClick={onClock} type="button"><HDIcon name="clock" size={16} /><span>{say("clockNeeds")}</span></button>}
        <Row description={`${say("cornerHint")} ${say("kidsHint", { kids: t("viewKids") })}`} label={say("corner")}><Switch checked={companion.corner} label={say("corner")} onChange={(corner) => set({ corner })} /></Row>
        {companion.corner && <Row label={say("side")}><HDSegmented ariaLabel={say("side")} onChange={(side) => set({ side: side as "left" | "right" })} options={[{ value: "left", label: say("left") }, { value: "right", label: say("right") }]} value={companion.side} /></Row>}
      </section>
      <section className="st-panel">
        <h2>{say("reminders")}</h2><p>{say("remindersHint")}</p>
        {pro ? <>
          {companion.reminders.map((item) => <div className="cp-reminder" key={item.id}>
            <input aria-label={say("reminderText")} className="st-input st-input--framed" maxLength={80} onChange={(event) => remind(item.id, { text: event.target.value })} placeholder={say("reminderText")} value={item.text} />
            <input aria-label={t("seasonsDate")} className="st-input st-input--framed" onChange={(event) => { if (event.target.value) remind(item.id, { time: event.target.value.slice(0, 5) }); }} type="time" value={item.time} />
            <HDSelect ariaLabel={say("reminders")} onChange={(when) => remind(item.id, { when: when === "once" ? dayKey(new Date()) : when })} options={days} value={item.when.length === 10 ? "once" : item.when} />
            {item.when.length === 10 && <input aria-label={t("seasonsDate")} className="st-input st-input--framed" onChange={(event) => { if (event.target.value) remind(item.id, { when: event.target.value }); }} type="date" value={item.when} />}
            <button aria-label={say("remove")} onClick={() => set({ reminders: companion.reminders.filter((one) => one.id !== item.id) })} type="button"><HDIcon name="trash" size={17} /></button>
          </div>)}
          {companion.reminders.length < 30 && <button className="cp-note" onClick={() => set({ reminders: [...companion.reminders, { id: Math.random().toString(36).slice(2, 10), text: "", time: "08:00", when: "daily" }] })} type="button"><HDIcon name="plus" size={16} /><span>{say("addReminder")}</span></button>}
        </> : <div><button className="cp-pro" onClick={onUpsell} type="button"><HDIcon name="lock" size={12} />Pro</button></div>}
      </section>
      <section className="st-panel">
        <h2>{say("news")}</h2><p>{say("newsHint")}</p>
        {pro && <>
          <Row description={say("paceHint")} label={say("pace")}><HDSegmented ariaLabel={say("pace")} onChange={(pace) => set({ pace: pace as typeof companion.pace })} options={(["calm", "normal", "lively"] as const).map((value) => ({ value, label: say(value) }))} value={companion.pace} /></Row>
          <Row description={say("learnHint")} label={say("forget")}><button aria-label={say("forget")} className="cp-pro" disabled={!learned} onClick={() => { forgetHabits(); setLearned(false); }} style={learned ? undefined : { opacity: .45 }} type="button"><HDIcon name="refresh" size={16} /></button></Row>
        </>}
        {GROUPS.map(([group, kinds]) => <div className="cp-news" key={group}>
          <h3 className="cp-group">{say(`g_${group}`)}</h3>
          {kinds.map((kind) => { const label = say(`n_${kind}`), on = !companion.off.includes(kind), hint = HINTS[kind]; return <div className="cp-news" key={kind}>
            <Row description={hint && say(hint)} label={label}>{pro || FREE_NEWS.has(kind) ? <Switch checked={on} label={label} onChange={(next) => set({ off: next ? companion.off.filter((item) => item !== kind) : [...companion.off, kind] })} /> : <button className="cp-pro" onClick={onUpsell} type="button"><HDIcon name="lock" size={12} />Pro</button>}</Row>
            {kind === "open" && on && <>
              <Row label={say("after")}><HDSelect ariaLabel={say("after")} onChange={(after) => set({ after: Number(after) })} options={AFTER.map((minutes) => ({ value: String(minutes), label: minutes < 60 ? `${minutes} ${say("min")}` : `1 ${say("hour")}` }))} value={String(companion.after)} /></Row>
              <Row description={say("buttonsHint")} label={say("buttons")}><Switch checked={companion.buttons} label={say("buttons")} onChange={(buttons) => set({ buttons })} /></Row>
            </>}
            {kind === "bed" && on && pro && <Row label={say("bedAt")}><input aria-label={say("bedAt")} className="st-input st-input--framed" onChange={(event) => { if (event.target.value) set({ bed: event.target.value.slice(0, 5) }); }} style={{ colorScheme: "dark", flex: "none", width: "auto" }} type="time" value={companion.bed} /></Row>}
            {kind === "lights" && on && pro && <Row label={say("after")}><HDSelect ariaLabel={say("n_lights")} onChange={(lights) => set({ lights: Number(lights) })} options={LIGHTS.map((hours) => ({ value: String(hours), label: `${hours} ${say("hour")}` }))} value={String(companion.lights)} /></Row>}
            {kind === "calendar" && on && pro && <Row label={say("before")}><HDSelect ariaLabel={say("before")} onChange={(before) => set({ before: Number(before) })} options={BEFORE.map((minutes) => ({ value: String(minutes), label: minutes < 60 ? `${minutes} ${say("min")}` : `${minutes / 60} ${say("hour")}` }))} value={String(companion.before)} /></Row>}
          </div>; })}
        </div>)}
      </section>
    </>}
  </>;
}
